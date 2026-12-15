/* eslint-disable security/detect-non-literal-fs-filename */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';

import { isAuthenticated, UNAUTHORIZED_ERROR } from '@/lib/authGuard';
import { prisma } from '@/lib/prisma';
import AdmZip from 'adm-zip';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { revalidatePath } from 'next/cache';

// Helper definitions

/**
 * Validates a ZIP entry name and resolves it against the extraction base
 * directory (defense in depth: both the validate pass and the write pass call
 * this, so neither pass trusts the other).
 *
 * Returns the resolved absolute target path, or null if the name is unsafe
 * (empty, absolute, or containing path traversal segments).
 */
function assertSafeEntryName(entryName: string, baseDir: string): string | null {
  // Sanitization check to satisfy CodeQL's Zip Slip sanitizer patterns
  const normalized = entryName.replace(/\\/g, '/');
  if (
    !entryName ||
    path.isAbsolute(entryName) ||
    normalized.startsWith('/') ||
    entryName.includes('..') ||
    entryName.indexOf('..') !== -1
  ) {
    return null;
  }

  const targetPath = path.resolve(baseDir, entryName);
  const baseResolved = path.resolve(baseDir);
  const basePrefix = `${baseResolved}${path.sep}`;
  if (targetPath !== baseResolved && !targetPath.startsWith(basePrefix)) {
    return null;
  }

  return targetPath;
}

export interface ParseSyncSummary {
  categories: number;
  items: number;
  organizations: number;
  events: number;
  photos: number;
}

export type ParseSyncResult =
  | { success: true; summary: ParseSyncSummary; tempDir: string }
  | { success: false; error: string };

export type ImportSyncResult =
  | { success: true; imported: number; skipped: number }
  | { success: false; error: string };

interface LineItemKey {
  itemId: number;
  quantity: number;
  condition: string;
  lockedValue: number;
}

/**
 * Compares two lists of donated line items as multisets, keyed by
 * (item ID, condition, quantity, locked value). Item IDs must already be
 * remapped to their database equivalents before comparison, so the check is
 * not fooled by the differing ID spaces of the export file and the database.
 */
function lineItemsMatch(a: LineItemKey[], b: LineItemKey[]): boolean {
  const tally = (list: LineItemKey[]) => {
    const counts = new Map<string, number>();
    for (const item of list) {
      const key = `${item.itemId}|${item.condition}|${item.quantity}|${item.lockedValue}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  };

  const countsA = tally(a);
  const countsB = tally(b);
  if (countsA.size !== countsB.size) {
    return false;
  }
  for (const [key, count] of countsA) {
    if (countsB.get(key) !== count) {
      return false;
    }
  }
  return true;
}

export async function parseSyncPackage(formData: FormData): Promise<ParseSyncResult> {
  try {
    if (!(await isAuthenticated())) {
      return { success: false, error: UNAUTHORIZED_ERROR };
    }

    const file = formData.get('file') as File | null;
    if (!file || file.size === 0) {
      return { success: false, error: 'No file provided' };
    }

    let buffer: Buffer;
    if (typeof file.arrayBuffer === 'function') {
      const bytes = await file.arrayBuffer();
      buffer = Buffer.from(bytes);
    } else {
      // Fallback for environments where arrayBuffer is not directly on Blob/File (e.g. some test environments)
      const arrayBuffer = await new Response(file as any).arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    }

    // Validate zip magic header: PK\x03\x04 (0x04034b50 in little endian)
    if (buffer.length < 4 || buffer.readUInt32LE(0) !== 0x04034b50) {
      return { success: false, error: 'Invalid sync package (not a ZIP archive)' };
    }

    let zip: AdmZip;
    try {
      zip = new AdmZip(buffer);
    } catch {
      return { success: false, error: 'Invalid sync package (not a ZIP archive)' };
    }

    const entries = zip.getEntries();
    const MAX_FILE_COUNT = 5000;
    const MAX_SINGLE_SIZE = 25 * 1024 * 1024; // 25MB
    const MAX_TOTAL_SIZE = 1024 * 1024 * 1024; // 1GB

    if (entries.length > MAX_FILE_COUNT) {
      return { success: false, error: 'Too many files in sync package' };
    }

    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'dt-sync-'));
    const resolvedTempDir = path.resolve(tempDir);

    let totalSize = 0;

    for (const entry of entries) {
      const entryName = entry.entryName;

      if (assertSafeEntryName(entryName, resolvedTempDir) === null) {
        await fs.rm(resolvedTempDir, { recursive: true, force: true });
        return { success: false, error: `Path traversal detected: ${entryName}` };
      }

      if (!entry.isDirectory) {
        const singleSize = entry.header.size;
        if (singleSize > MAX_SINGLE_SIZE) {
          await fs.rm(resolvedTempDir, { recursive: true, force: true });
          return { success: false, error: `Single file size limit exceeded: ${entryName}` };
        }
        totalSize += singleSize;
        if (totalSize > MAX_TOTAL_SIZE) {
          await fs.rm(resolvedTempDir, { recursive: true, force: true });
          return { success: false, error: 'Total size limit exceeded' };
        }
      }
    }

    // Write entries to temp directory
    for (const entry of entries) {
      if (entry.isDirectory) continue;

      const entryName = entry.entryName;

      const targetPath = assertSafeEntryName(entryName, resolvedTempDir);
      if (targetPath === null) {
        await fs.rm(resolvedTempDir, { recursive: true, force: true });
        return { success: false, error: `Path traversal detected: ${entryName}` };
      }

      await fs.mkdir(path.dirname(targetPath), { recursive: true });
      await fs.writeFile(targetPath, entry.getData());
    }

    const metadataPath = path.join(resolvedTempDir, 'metadata.json');
    let hasMetadata = false;
    try {
      await fs.access(metadataPath);
      hasMetadata = true;
    } catch {}

    if (!hasMetadata) {
      await fs.rm(resolvedTempDir, { recursive: true, force: true });
      return { success: false, error: 'Missing metadata.json in sync package' };
    }

    const metadataContent = await fs.readFile(metadataPath, 'utf8');
    let metadata: any;
    try {
      metadata = JSON.parse(metadataContent);
    } catch {
      await fs.rm(resolvedTempDir, { recursive: true, force: true });
      return { success: false, error: 'Invalid metadata.json format' };
    }

    const summary = {
      categories: metadata.categories?.length || 0,
      items: metadata.items?.length || 0,
      organizations: metadata.organizations?.length || 0,
      events: metadata.donationEvents?.length || 0,
      photos: metadata.eventPhotos?.length || 0,
    };

    return {
      success: true,
      summary,
      tempDir: resolvedTempDir,
    };
  } catch (error) {
    console.error('CRITICAL: parseSyncPackage failed', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred during parsing'
    };
  }
}

export async function importSyncPackage(formData: FormData): Promise<ImportSyncResult> {
  const parseResult = await parseSyncPackage(formData);
  if (!parseResult.success) {
    return parseResult;
  }

  const { tempDir } = parseResult;
  const copiedFiles: string[] = [];
  let importedCount = 0;
  let skippedCount = 0;

  try {
    const metadataPath = path.join(tempDir, 'metadata.json');
    const metadataContent = await fs.readFile(metadataPath, 'utf8');
    const metadata = JSON.parse(metadataContent);

    await prisma.$transaction(async (tx) => {
      // 1. Remap Categories (Unique by name)
      const categoryMap = new Map<number, number>(); // oldCategoryId -> newCategoryId
      if (metadata.categories) {
        for (const cat of metadata.categories) {
          const existing = await tx.category.findUnique({
            where: { name: cat.name },
          });

          if (existing) {
            categoryMap.set(cat.id, existing.id);
          } else {
            const created = await tx.category.create({
              data: { name: cat.name },
            });
            categoryMap.set(cat.id, created.id);
          }
        }
      }

      // 2. Remap Items (Unique by categoryId + description)
      const itemMap = new Map<number, number>(); // oldItemId -> newItemId
      if (metadata.items) {
        for (const item of metadata.items) {
          const mappedCategoryId = categoryMap.get(item.categoryId);
          if (!mappedCategoryId) {
            throw new Error(`Category mapping missing for item: ${item.description}`);
          }

          const existing = await tx.item.findUnique({
            where: {
              categoryId_description: {
                categoryId: mappedCategoryId,
                description: item.description,
              },
            },
          });

          if (existing) {
            itemMap.set(item.id, existing.id);
          } else {
            const created = await tx.item.create({
              data: {
                categoryId: mappedCategoryId,
                description: item.description,
                leafName: item.leafName ?? '',
                defaultHigh: item.defaultHigh ?? null,
                defaultMedium: item.defaultMedium ?? null,
                userHigh: item.userHigh ?? null,
                userMedium: item.userMedium ?? null,
                isCustomItem: item.isCustomItem ?? false,
              },
            });
            itemMap.set(item.id, created.id);
          }
        }
      }

      // 3. Remap Organizations (Unique by name, or match by taxId)
      const orgMap = new Map<number, number>(); // oldOrgId -> newOrgId
      if (metadata.organizations) {
        for (const org of metadata.organizations) {
          let existing = null;

          if (org.taxId) {
            existing = await tx.organization.findFirst({
              where: { taxId: org.taxId },
            });
          }

          if (!existing) {
            existing = await tx.organization.findUnique({
              where: { name: org.name },
            });
          }

          if (existing) {
            orgMap.set(org.id, existing.id);
          } else {
            const created = await tx.organization.create({
              data: {
                name: org.name,
                address: org.address ?? null,
                taxId: org.taxId ?? null,
              },
            });
            orgMap.set(org.id, created.id);
          }
        }
      }

      // Helper function to calculate total value of exported events
      const getExportedEventTotalValue = (event: any) => {
        if (event.type === 'ITEMS') {
          const eventItems = (metadata.donatedItems || []).filter((di: any) => di.eventId === event.id);
          return eventItems.reduce((sum: number, di: any) => sum + (di.quantity * di.lockedValue), 0);
        } else if (event.type === 'MILEAGE') {
          return (event.milesDriven || 0) * (event.mileageRate || 0.14) + (event.parkingAndTolls || 0);
        }
        return event.cashAmount ?? 0;
      };

      // Helper function to calculate total value of db events
      const getDbEventTotalValue = (event: any) => {
        if (event.type === 'ITEMS') {
          return (event.items || []).reduce((sum: number, di: any) => sum + (di.quantity * di.lockedValue), 0);
        } else if (event.type === 'MILEAGE') {
          return (event.milesDriven || 0) * (event.mileageRate || 0.14) + (event.parkingAndTolls || 0);
        }
        return event.cashAmount ?? 0;
      };

      // Helper to check same calendar day
      const isSameDay = (date1: Date, date2: Date) => {
        return date1.getUTCFullYear() === date2.getUTCFullYear() &&
               date1.getUTCMonth() === date2.getUTCMonth() &&
               date1.getUTCDate() === date2.getUTCDate();
      };

      // 4. Remap Donation Events & Sub-items
      if (metadata.donationEvents) {
        for (const event of metadata.donationEvents) {
          const mappedOrgId = orgMap.get(event.organizationId);
          if (!mappedOrgId) {
            throw new Error(`Organization mapping missing for event: ${event.id}`);
          }

          const eventDate = new Date(event.date);

          // Get potential duplicates (same day + organization)
          const startOfDay = new Date(eventDate);
          startOfDay.setUTCHours(0, 0, 0, 0);
          const endOfDay = new Date(eventDate);
          endOfDay.setUTCHours(23, 59, 59, 999);

          const potentialDuplicates = await tx.donationEvent.findMany({
            where: {
              organizationId: mappedOrgId,
              date: {
                gte: startOfDay,
                lte: endOfDay,
              },
            },
            include: {
              items: true,
            },
          });

          // Check if it matches duplicate criteria
          const exportedTotalValue = getExportedEventTotalValue(event);
          let isDuplicate = false;

          // Line items of the exported event, with item IDs already remapped to
          // their database equivalents so the multiset comparison is not fooled
          // by the differing ID spaces of the export file and the database.
          const exportedLineItems: LineItemKey[] = (metadata.donatedItems || [])
            .filter((di: any) => di.eventId === event.id)
            .map((di: any) => ({
              itemId: itemMap.get(di.itemId) ?? di.itemId,
              quantity: di.quantity,
              condition: di.condition,
              lockedValue: di.lockedValue,
            }));

          for (const dbEvent of potentialDuplicates) {
            const dbEventDate = new Date(dbEvent.date);
            const dbTotalValue = getDbEventTotalValue(dbEvent);

            if (
              isSameDay(eventDate, dbEventDate) &&
              dbEvent.type === event.type &&
              dbTotalValue === exportedTotalValue
            ) {
              if (event.type === 'CASH') {
                if ((dbEvent.cashAmount ?? null) === (event.cashAmount ?? null)) {
                  isDuplicate = true;
                  break;
                }
              } else if (event.type === 'ASSETS') {
                if (
                  (dbEvent.cashAmount ?? null) === (event.cashAmount ?? null) &&
                  dbEvent.assetTicker === event.assetTicker &&
                  dbEvent.assetShares === event.assetShares
                ) {
                  isDuplicate = true;
                  break;
                }
              } else if (event.type === 'MILEAGE') {
                if (
                  dbEvent.milesDriven === event.milesDriven &&
                  dbEvent.parkingAndTolls === event.parkingAndTolls &&
                  dbEvent.mileageRate === event.mileageRate
                ) {
                  isDuplicate = true;
                  break;
                }
              } else {
                // ITEMS: two events are only duplicates when their line items
                // match as a multiset, not merely when the totals agree.
                const dbLineItems: LineItemKey[] = (dbEvent.items || []).map((di: any) => ({
                  itemId: di.itemId,
                  quantity: di.quantity,
                  condition: di.condition,
                  lockedValue: di.lockedValue,
                }));
                isDuplicate = lineItemsMatch(exportedLineItems, dbLineItems);
                if (isDuplicate) {
                  break;
                }
              }
            }
          }

          if (isDuplicate) {
            // Skip duplicate event, its items, and photos
            skippedCount += 1;
            continue;
          }

          importedCount += 1;

          // Create new donation event
          const createdEvent = await tx.donationEvent.create({
            data: {
              organizationId: mappedOrgId,
              date: eventDate,
              type: event.type ?? 'ITEMS',
              cashAmount: event.cashAmount ?? (event.type === 'MILEAGE' ? (event.milesDriven || 0) * (event.mileageRate || 0.14) + (event.parkingAndTolls || 0) : null),
              assetTicker: event.assetTicker ?? null,
              assetShares: event.assetShares ?? null,
              milesDriven: event.milesDriven ?? null,
              parkingAndTolls: event.parkingAndTolls ?? null,
              mileageRate: event.mileageRate ?? null,
              notes: event.notes ?? null,
            },
          });

          // Create donated items
          const eventItems = (metadata.donatedItems || []).filter((di: any) => di.eventId === event.id);
          for (const di of eventItems) {
            const mappedItemId = itemMap.get(di.itemId);
            if (!mappedItemId) {
              throw new Error(`Item mapping missing for donated item: ${di.id}`);
            }

            await tx.donatedItem.create({
              data: {
                eventId: createdEvent.id,
                itemId: mappedItemId,
                quantity: di.quantity,
                condition: di.condition,
                lockedValue: di.lockedValue,
              },
            });
          }

          // Copy and create event photos
          const eventPhotos = (metadata.eventPhotos || []).filter((ep: any) => ep.eventId === event.id);
          const storagePath = process.env.IMAGE_STORAGE_PATH || path.join(process.cwd(), 'storage', 'donations');
          await fs.mkdir(storagePath, { recursive: true });

          for (const ep of eventPhotos) {
            const originalFilename = path.basename(ep.filePath);
            const uniqueFilename = `${Date.now()}_${originalFilename}`;
            const targetFilePath = path.join(storagePath, uniqueFilename);
            const sourceFilePath = path.join(tempDir, 'photos', originalFilename);

            // Copy physical file from temp extraction directory to application storage
            await fs.copyFile(sourceFilePath, targetFilePath);
            copiedFiles.push(targetFilePath);

            // Create EventPhoto database record
            await tx.eventPhoto.create({
              data: {
                eventId: createdEvent.id,
                filePath: targetFilePath,
              },
            });
          }
        }
      }
    });

    revalidatePath('/donations');
    revalidatePath('/');
    return { success: true, imported: importedCount, skipped: skippedCount };
  } catch (error) {
    // DB rollback is automatic under transaction. Clean up copied files on disk.
    for (const filePath of copiedFiles) {
      try {
        await fs.unlink(filePath);
      } catch (e) {
        console.error(`Failed to clean up file ${filePath} on rollback:`, e);
      }
    }

    console.error('CRITICAL: importSyncPackage failed', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred during import',
    };
  } finally {
    // Always clean up the extracted temporary directory
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}

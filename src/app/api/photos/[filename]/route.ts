import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

/**
 * Resolve `candidate` against `baseDir` and return the result only if it stays
 * inside the storage directory. Returns null when the path escapes the storage
 * directory (an absolute path such as /etc/passwd, or a ../ traversal), so the
 * caller can refuse to read it rather than disclosing why.
 */
function resolveInsideStorage(baseDir: string, candidate: string): string | null {
  const resolved = path.resolve(baseDir, candidate);
  const prefix = `${path.resolve(baseDir)}${path.sep}`;
  return resolved.startsWith(prefix) ? resolved : null;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const session = await auth();
    if (!session) {
      return new NextResponse('Unauthorized: Access denied.', { status: 401 });
    }

    const { filename } = await params;

    // Security check: Basic prevention of directory traversal
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return new NextResponse('Invalid filename', { status: 400 });
    }

    const storageDir = process.env.IMAGE_STORAGE_PATH || path.join(process.cwd(), 'storage', 'donations');

    // Resolve the requested file against the storage directory and assert it stays
    // inside, so a crafted filename can never escape the storage directory.
    const primaryPath = resolveInsideStorage(storageDir, filename);
    if (!primaryPath) {
      return new NextResponse('File not found', { status: 404 });
    }

    let fileBuffer: Buffer;
    try {
      // eslint-disable-next-line security/detect-non-literal-fs-filename
      fileBuffer = await fs.readFile(primaryPath);
    } catch (error) {
      // Fallback: look the file up by its stored path. Use an exact match (not a
      // suffix match) so records sharing a filename cannot be confused, and only
      // serve the path if it resolves inside the storage directory, so a tampered
      // or corrupted filePath cannot be used to read arbitrary files.
      let fallbackPath: string | null = null;
      try {
        const photoRecord = await prisma.eventPhoto.findFirst({
          where: {
            filePath: {
              equals: primaryPath,
            },
          },
        });

        if (photoRecord && photoRecord.filePath) {
          fallbackPath = resolveInsideStorage(storageDir, photoRecord.filePath);
        }
      } catch (dbError) {
        console.error(`Database lookup failed for photo: ${filename}`, dbError);
      }

      if (!fallbackPath) {
        console.error(`File not found in primary path or fallback database path: ${filename}`, error);
        return new NextResponse('File not found', { status: 404 });
      }

      try {
        // eslint-disable-next-line security/detect-non-literal-fs-filename
        fileBuffer = await fs.readFile(fallbackPath);
      } catch (readError) {
        console.error(`Failed to read fallback path for photo: ${filename}`, readError);
        return new NextResponse('File not found', { status: 404 });
      }
    }

    // Determine content type based on extension
    const ext = path.extname(filename).toLowerCase();
    let contentType = 'application/octet-stream';

    if (['.jpg', '.jpeg'].includes(ext)) contentType = 'image/jpeg';
    else if (ext === '.png') contentType = 'image/png';
    else if (ext === '.gif') contentType = 'image/gif';
    else if (ext === '.webp') contentType = 'image/webp';
    else if (ext === '.pdf') contentType = 'application/pdf';

    return new NextResponse(new Uint8Array(fileBuffer), {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('API Error in photo route:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

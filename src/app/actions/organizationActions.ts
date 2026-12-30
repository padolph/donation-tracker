'use server';

import { isAuthenticated, UNAUTHORIZED_ERROR } from '@/lib/authGuard';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { Prisma } from '@prisma/client';

interface OrganizationData {
  name: string;
  address?: string | null;
  taxId?: string | null;
  defaultCategory?: string | null;
}

// Organization.name is @unique, so a duplicate name fails with Prisma's P2002.
// Show a plain explanation instead of the raw database message.
function isDuplicateNameError(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

function duplicateNameMessage(name: string): string {
  return `An organization named "${name.trim()}" already exists. Choose a different name, or select the existing organization.`;
}

export async function getOrganizations() {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  try {
    const organizations = await prisma.organization.findMany({
      include: {
        donations: {
          include: {
            items: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    const mappedOrganizations = organizations.map((org) => {
      let totalDonated = 0;
      for (const donation of org.donations) {
        if (donation.type === 'MILEAGE') {
          totalDonated += (donation.milesDriven || 0) * (donation.mileageRate || 0.14) + (donation.parkingAndTolls || 0);
        } else if (donation.cashAmount) {
          totalDonated += donation.cashAmount;
        }
        for (const item of donation.items) {
          totalDonated += item.lockedValue * item.quantity;
        }
      }

      return {
        id: org.id,
        name: org.name,
        address: org.address,
        taxId: org.taxId,
        totalDonated,
        donationCount: org.donations.length,
      };
    });

    return { success: true, organizations: mappedOrganizations };
  } catch (error) {
    console.error('CRITICAL: getOrganizations failed', error);

    let message = 'An unexpected error occurred while fetching organizations.';
    if (error instanceof Error) {
      message = error.message;
    }

    return {
      success: false,
      error: message,
    };
  }
}

export async function createOrganization(data: OrganizationData) {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  try {
    const organization = await prisma.organization.create({
      data: {
        name: data.name,
        address: data.address,
        taxId: data.taxId,
      },
    });

    revalidatePath('/organizations');
    return { success: true, organization };
  } catch (error) {
    if (isDuplicateNameError(error)) {
      return { success: false, error: duplicateNameMessage(data.name) };
    }
    let message = 'An unexpected error occurred while creating the organization.';
    if (error instanceof Error) {
      message = error.message;
    }
    return { success: false, error: message };
  }
}

export async function updateOrganization(id: number, data: OrganizationData) {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  try {
    const organization = await prisma.organization.update({
      where: { id },
      data: {
        name: data.name,
        address: data.address,
        taxId: data.taxId,
      },
    });

    revalidatePath('/organizations');
    return { success: true, organization };
  } catch (error) {
    if (isDuplicateNameError(error)) {
      return { success: false, error: duplicateNameMessage(data.name) };
    }
    let message = 'An unexpected error occurred while updating the organization.';
    if (error instanceof Error) {
      message = error.message;
    }
    return { success: false, error: message };
  }
}

export async function deleteOrganization(id: number) {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  try {
    const donationCount = await prisma.donationEvent.count({
      where: { organizationId: id },
    });

    if (donationCount > 0) {
      return {
        success: false,
        error: 'Cannot delete organization because it has associated donations. Please delete all donations to this organization first.',
      };
    }

    await prisma.organization.delete({
      where: { id },
    });

    revalidatePath('/organizations');
    return { success: true };
  } catch (error) {
    let message = 'An unexpected error occurred while deleting the organization.';
    if (error instanceof Error) {
      message = error.message;
    }
    return { success: false, error: message };
  }
}

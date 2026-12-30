import { getOrganizations, createOrganization, updateOrganization, deleteOrganization } from '../organizationActions';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { UNAUTHORIZED_ERROR } from '@/lib/authGuard';
import { Prisma } from '@prisma/client';

function uniqueNameError() {
  return new Prisma.PrismaClientKnownRequestError(
    'Unique constraint failed on the fields: (`name`)',
    { code: 'P2002', clientVersion: '5.0.0', meta: { target: ['name'] } },
  );
}

// Server actions check the session themselves; default to a logged-in user.
let mockSession: { user: { name: string } } | null = { user: { name: 'Test User' } };
jest.mock('@/auth', () => ({
  auth: () => Promise.resolve(mockSession),
}));

// Mock Prisma
jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  prisma: {
    organization: {
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
    donationEvent: {
      count: jest.fn(),
    },
  },
}));

// Mock next/cache
jest.mock('next/cache', () => ({
  revalidatePath: jest.fn(),
}));

describe('organizationActions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getOrganizations', () => {
    it('should return organizations with aggregated total donated amounts', async () => {
      const mockOrgs = [
        {
          id: 1,
          name: 'Org 1',
          address: null,
          taxId: null,
          defaultCategory: null,
          donations: [
            {
              items: [{ quantity: 1, lockedValue: 10 }, { quantity: 2, lockedValue: 5 }],
              cashAmount: null,
              assetShares: null,
            },
            {
              items: [],
              cashAmount: 50,
              assetShares: null,
            }
          ]
        },
        {
          id: 2,
          name: 'Org 2',
          address: '123 Main St',
          taxId: '12-3456789',
          donations: []
        }
      ];

      (prisma.organization.findMany as jest.Mock).mockResolvedValue(mockOrgs);

      const result = await getOrganizations();

      expect(result).toEqual({
        success: true,
        organizations: [
          { id: 1, name: 'Org 1', address: null, taxId: null, totalDonated: 70, donationCount: 2 },
          { id: 2, name: 'Org 2', address: '123 Main St', taxId: '12-3456789', totalDonated: 0, donationCount: 0 },
        ],
      });
      expect(prisma.organization.findMany).toHaveBeenCalledWith(expect.objectContaining({
        include: {
          donations: {
            include: {
              items: true
            }
          }
        }
      }));
    });

    it('should correctly aggregate MILEAGE donations into totalDonated even if cashAmount is null', async () => {
      const mockOrgs = [
        {
          id: 1,
          name: 'Org 1',
          address: null,
          taxId: null,
          donations: [
            {
              type: 'MILEAGE',
              items: [],
              cashAmount: null,
              milesDriven: 50,
              mileageRate: 0.14,
              parkingAndTolls: 3,
            },
          ],
        },
      ];

      (prisma.organization.findMany as jest.Mock).mockResolvedValue(mockOrgs);

      const result = await getOrganizations();

      expect(result).toEqual({
        success: true,
        organizations: [
          { id: 1, name: 'Org 1', address: null, taxId: null, totalDonated: 10, donationCount: 1 },
        ],
      });
      // (50 * 0.14) + 3 = 7 + 3 = 10
    });
  });

  describe('createOrganization', () => {
    it('should create an organization and revalidate path', async () => {
      const mockData = { name: 'Updated Org', address: '456 St', taxId: '987' };
      (prisma.organization.create as jest.Mock).mockResolvedValue({ id: 3, ...mockData });

      const result = await createOrganization(mockData);

      expect(result.success).toBe(true);
      expect(result.organization?.id).toBe(3);
      expect(prisma.organization.create).toHaveBeenCalledWith({ data: mockData });
      expect(revalidatePath).toHaveBeenCalledWith('/organizations');
    });

    it('should return an error if creation fails', async () => {
      (prisma.organization.create as jest.Mock).mockRejectedValue(new Error('Unique constraint'));
      const result = await createOrganization({ name: 'Fail Org' });
      expect(result.success).toBe(false);
      expect(result.error).toBe('Unique constraint');
    });

    it('should explain that the name is taken when a charity with that name already exists', async () => {
      (prisma.organization.create as jest.Mock).mockRejectedValue(uniqueNameError());
      const result = await createOrganization({ name: 'Goodwill of Silicon Valley' });
      expect(result.success).toBe(false);
      expect(result.error).toBe(
        'An organization named "Goodwill of Silicon Valley" already exists. Choose a different name, or select the existing organization.',
      );
    });
  });

  describe('updateOrganization', () => {
    it('should update an organization and revalidate path', async () => {
      const mockData = { name: 'Updated Org', address: '456 St', taxId: '987' };
      (prisma.organization.update as jest.Mock).mockResolvedValue({ id: 3, ...mockData });

      const result = await updateOrganization(3, mockData);

      expect(result.success).toBe(true);
      expect(prisma.organization.update).toHaveBeenCalledWith({ where: { id: 3 }, data: mockData });
      expect(revalidatePath).toHaveBeenCalledWith('/organizations');
    });

    it('should explain that the name is taken when renaming to an existing charity name', async () => {
      (prisma.organization.update as jest.Mock).mockRejectedValue(uniqueNameError());
      const result = await updateOrganization(3, { name: 'Goodwill' });
      expect(result.success).toBe(false);
      expect(result.error).toBe(
        'An organization named "Goodwill" already exists. Choose a different name, or select the existing organization.',
      );
      expect(revalidatePath).not.toHaveBeenCalled();
    });
  });

  describe('deleteOrganization', () => {
    it('should delete an organization if no donations exist', async () => {
      (prisma.donationEvent.count as jest.Mock).mockResolvedValue(0);
      (prisma.organization.delete as jest.Mock).mockResolvedValue({ id: 3 });
      const result = await deleteOrganization(3);

      expect(result.success).toBe(true);
      expect(prisma.donationEvent.count).toHaveBeenCalledWith({ where: { organizationId: 3 } });
      expect(prisma.organization.delete).toHaveBeenCalledWith({ where: { id: 3 } });
      expect(revalidatePath).toHaveBeenCalledWith('/organizations');
    });

    it('should return validation error if donations exist', async () => {
      (prisma.donationEvent.count as jest.Mock).mockResolvedValue(1);
      const result = await deleteOrganization(3);

      expect(result.success).toBe(false);
      expect(result.error).toBe('Cannot delete organization because it has associated donations. Please delete all donations to this organization first.');
      expect(prisma.donationEvent.count).toHaveBeenCalledWith({ where: { organizationId: 3 } });
      expect(prisma.organization.delete).not.toHaveBeenCalled();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it('should return an error if delete fails', async () => {
      (prisma.donationEvent.count as jest.Mock).mockResolvedValue(0);
      (prisma.organization.delete as jest.Mock).mockRejectedValue(new Error('Foreign key constraint'));
      const result = await deleteOrganization(3);
      expect(result.success).toBe(false);
      expect(result.error).toBe('Foreign key constraint');
    });
  });
});

describe('when not logged in', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSession = null;
  });

  afterEach(() => {
    mockSession = { user: { name: 'Test User' } };
  });

  it('getOrganizations returns Unauthorized without querying', async () => {
    const result = await getOrganizations();
    expect(result).toEqual({ success: false, error: UNAUTHORIZED_ERROR });
    expect(prisma.organization.findMany).not.toHaveBeenCalled();
  });

  it.each([
    ['createOrganization', () => createOrganization({ name: 'Org' })],
    ['updateOrganization', () => updateOrganization(1, { name: 'Org' })],
    ['deleteOrganization', () => deleteOrganization(1)],
  ])('%s returns Unauthorized without touching the database', async (_name, call) => {
    const result = await call();
    expect(result).toEqual({ success: false, error: UNAUTHORIZED_ERROR });
    expect(prisma.organization.create).not.toHaveBeenCalled();
    expect(prisma.organization.update).not.toHaveBeenCalled();
    expect(prisma.organization.delete).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });
});

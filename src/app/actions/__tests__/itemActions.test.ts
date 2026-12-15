import { searchItems, getCategories, getItemsByCategory, createCustomItem } from '../itemActions';
import { prisma } from '@/lib/prisma';
import { DeepMockProxy } from 'jest-mock-extended';
import { UNAUTHORIZED_ERROR } from '@/lib/authGuard';

// Server actions check the session themselves; default to a logged-in user.
let mockSession: { user: { name: string } } | null = { user: { name: 'Test User' } };
jest.mock('@/auth', () => ({
  auth: () => Promise.resolve(mockSession),
}));

jest.mock('@/lib/prisma', () => {
  const { mockDeep } = jest.requireActual('jest-mock-extended');
  return {
    __esModule: true,
    prisma: mockDeep(),
  };
});

const prismaMock = prisma as unknown as DeepMockProxy<typeof prisma>;

beforeEach(() => {
  prismaMock.item.findMany.mockReset();
  prismaMock.item.create.mockReset();
  prismaMock.category.findMany.mockReset();
});

describe('itemActions', () => {
  describe('searchItems', () => {
    it('should return items matching the search query in description', async () => {
      const mockItems = [
        {
          id: 1,
          description: 'Winter Coat',
          leafName: 'Coat',
          categoryId: 1,
          defaultHigh: 50,
          defaultMedium: 25,
          userHigh: null,
          userMedium: null,
          isCustomItem: false,
          category: { id: 1, name: 'Clothing' },
        },
      ];

      prismaMock.item.findMany.mockResolvedValue(mockItems as never[]);

      const result = await searchItems('Winter');

      expect(prismaMock.item.findMany).toHaveBeenCalledWith(expect.objectContaining({
        where: {
          AND: [
            {
              description: { contains: 'Winter' },
            },
          ],
        },
      }));
      expect(result).toEqual({ success: true, items: mockItems });
    });

    it('should return an empty items list if no query is provided', async () => {
      const result = await searchItems('');
      expect(result).toEqual({ success: true, items: [] });
      expect(prismaMock.item.findMany).not.toHaveBeenCalled();
    });

    it('should return a failure object if the database throws', async () => {
      prismaMock.item.findMany.mockRejectedValue(new Error('DB Error'));

      const result = await searchItems('Winter');

      expect(result).toEqual({ success: false, error: 'DB Error' });
    });
  });

  describe('getCategories', () => {
    it('should return all categories ordered by name', async () => {
      const mockCategories = [
        { id: 1, name: 'Automotive' },
        { id: 2, name: 'Clothing' },
      ];
      prismaMock.category.findMany.mockResolvedValue(mockCategories);

      const result = await getCategories();

      expect(prismaMock.category.findMany).toHaveBeenCalledWith({
        orderBy: { name: 'asc' },
      });
      expect(result).toEqual({ success: true, categories: mockCategories });
    });

    it('should return a failure object if the database throws', async () => {
      prismaMock.category.findMany.mockRejectedValue(new Error('DB Error'));

      const result = await getCategories();

      expect(result).toEqual({ success: false, error: 'DB Error' });
    });
  });

  describe('getItemsByCategory', () => {
    it('should return items for a specific category', async () => {
      const mockItems = [
        { id: 1, description: 'Item 1', categoryId: 1 },
      ];
      prismaMock.item.findMany.mockResolvedValue(mockItems as never[]);

      const result = await getItemsByCategory(1);

      expect(prismaMock.item.findMany).toHaveBeenCalledWith({
        where: { categoryId: 1 },
        include: { category: true },
        orderBy: { description: 'asc' },
      });
      expect(result).toEqual({ success: true, items: mockItems });
    });

    it('should return a failure object if the database throws', async () => {
      prismaMock.item.findMany.mockRejectedValue(new Error('DB Error'));

      const result = await getItemsByCategory(1);

      expect(result).toEqual({ success: false, error: 'DB Error' });
    });
  });

  describe('createCustomItem', () => {
    it('should create the item, link it to its category, and return it', async () => {
      const mockItem = {
        id: 99,
        description: 'Vintage Radio',
        leafName: 'Vintage Radio',
        categoryId: 5,
        defaultHigh: 40,
        defaultMedium: 20,
        userHigh: null,
        userMedium: null,
        isCustomItem: true,
        category: { id: 5, name: 'Electronics' },
      };
      prismaMock.item.create.mockResolvedValue(mockItem as never);

      const result = await createCustomItem({
        description: 'Vintage Radio',
        categoryName: 'Electronics',
        defaultHigh: 40,
        defaultMedium: 20,
      });

      expect(prismaMock.item.create).toHaveBeenCalledWith({
        data: {
          description: 'Vintage Radio',
          leafName: 'Vintage Radio',
          defaultHigh: 40,
          defaultMedium: 20,
          isCustomItem: true,
          category: {
            connectOrCreate: {
              where: { name: 'Electronics' },
              create: { name: 'Electronics' },
            },
          },
        },
        include: { category: true },
      });
      expect(result).toEqual({ success: true, item: mockItem });
    });

    it('should return a failure object if the database throws', async () => {
      prismaMock.item.create.mockRejectedValue(new Error('Unique constraint'));

      const result = await createCustomItem({
        description: 'Vintage Radio',
        categoryName: 'Electronics',
        defaultHigh: 40,
        defaultMedium: 20,
      });

      expect(result).toEqual({ success: false, error: 'Unique constraint' });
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

  it.each([
    ['searchItems', () => searchItems('coat')],
    ['getCategories', () => getCategories()],
    ['getItemsByCategory', () => getItemsByCategory(1)],
    ['createCustomItem', () => createCustomItem({ description: 'Hat', categoryName: 'Clothing', defaultHigh: 5, defaultMedium: 3 })],
  ])('%s returns Unauthorized without touching the database', async (_name, call) => {
    const result = await call();
    expect(result).toEqual({ success: false, error: UNAUTHORIZED_ERROR });
    expect(prismaMock.item.findMany).not.toHaveBeenCalled();
    expect(prismaMock.item.create).not.toHaveBeenCalled();
    expect(prismaMock.category.findMany).not.toHaveBeenCalled();
  });
});
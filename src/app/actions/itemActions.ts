'use server';

import { isAuthenticated, UNAUTHORIZED_ERROR } from '@/lib/authGuard';
import { prisma } from '@/lib/prisma';

export async function searchItems(query: string) {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  if (!query) {
    return { success: true, items: [] };
  }

  try {
    const terms = query.trim().split(/\s+/).filter(Boolean);

    const items = await prisma.item.findMany({
      where: {
        AND: terms.map((term) => ({
          description: {
            contains: term,
          },
        })),
      },
      include: {
        category: true,
      },
      orderBy: [
        {
          category: {
            name: 'asc',
          },
        },
        {
          description: 'asc',
        },
      ],
      take: 50, // Increased limit for broader searches
    });

    return { success: true, items };
  } catch (error) {
    console.error('CRITICAL: searchItems failed', error);

    // Provide a more descriptive error back to the client
    let message = 'An unexpected error occurred while searching for items.';
    if (error instanceof Error) {
      message = error.message;
    }

    return {
      success: false,
      error: message,
    };
  }
}

export async function getCategories() {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: 'asc',
      },
    });

    return { success: true, categories };
  } catch (error) {
    console.error('CRITICAL: getCategories failed', error);

    let message = 'An unexpected error occurred while fetching categories.';
    if (error instanceof Error) {
      message = error.message;
    }

    return {
      success: false,
      error: message,
    };
  }
}

export async function getItemsByCategory(categoryId: number) {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  try {
    const items = await prisma.item.findMany({
      where: {
        categoryId,
      },
      include: {
        category: true,
      },
      orderBy: {
        description: 'asc',
      },
    });

    return { success: true, items };
  } catch (error) {
    console.error('CRITICAL: getItemsByCategory failed', error);

    let message = 'An unexpected error occurred while fetching items for this category.';
    if (error instanceof Error) {
      message = error.message;
    }

    return {
      success: false,
      error: message,
    };
  }
}

export async function createCustomItem(data: {
  description: string;
  categoryName: string;
  defaultHigh: number;
  defaultMedium: number;
}) {
  if (!(await isAuthenticated())) {
    return { success: false, error: UNAUTHORIZED_ERROR };
  }

  try {
    const item = await prisma.item.create({
      data: {
        description: data.description,
        leafName: data.description, // For custom items, description is the leaf
        defaultHigh: data.defaultHigh,
        defaultMedium: data.defaultMedium,
        isCustomItem: true,
        category: {
          connectOrCreate: {
            where: { name: data.categoryName },
            create: { name: data.categoryName },
          },
        },
      },
      include: {
        category: true,
      },
    });

    return { success: true, item };
  } catch (error) {
    console.error('CRITICAL: createCustomItem failed', error);

    let message = 'An unexpected error occurred while creating the custom item.';
    if (error instanceof Error) {
      message = error.message;
    }

    return {
      success: false,
      error: message,
    };
  }
}
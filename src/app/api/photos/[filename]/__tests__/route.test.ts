
import { GET } from '../route';
import { NextRequest } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { prisma } from '@/lib/prisma';

jest.mock('fs/promises');

jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  prisma: {
    eventPhoto: {
      findFirst: jest.fn(),
    },
  },
}));

// The route checks the session itself; default to a logged-in user.
let mockSession: { user: { name: string } } | null = { user: { name: 'Test User' } };
jest.mock('@/auth', () => ({
  auth: () => Promise.resolve(mockSession),
}));

const mockPrisma = prisma as unknown as {
  eventPhoto: {
    findFirst: jest.MockedFunction<typeof prisma.eventPhoto.findFirst>;
  };
};

describe('GET /api/photos/[filename]', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = { ...originalEnv };
  });

  it('should serve file from IMAGE_STORAGE_PATH if it exists', async () => {
    const fileBuffer = Buffer.from('mock-data');
    (fs.readFile as jest.Mock).mockResolvedValueOnce(fileBuffer);

    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    const response = await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    expect(response.status).toBe(200);
    expect(fs.readFile).toHaveBeenCalledWith(expect.stringContaining('test.jpg'));
  });

  it('should fall back to absolute path from database if not found in IMAGE_STORAGE_PATH', async () => {
    const fileBuffer = Buffer.from('mock-data-fallback');
    // First read fails (not in IMAGE_STORAGE_PATH)
    (fs.readFile as jest.Mock).mockRejectedValueOnce(new Error('ENOENT'));
    // Second read succeeds (fallback path)
    (fs.readFile as jest.Mock).mockResolvedValueOnce(fileBuffer);

    // Mock prisma to return the fallback path
    mockPrisma.eventPhoto.findFirst.mockResolvedValueOnce({
      id: 1,
      eventId: 1,
      filePath: '/fallback/path/test.jpg',
    });

    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    const response = await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    expect(response.status).toBe(200);
    expect(mockPrisma.eventPhoto.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          filePath: {
            endsWith: 'test.jpg',
          },
        },
      })
    );
    expect(fs.readFile).toHaveBeenNthCalledWith(1, expect.stringContaining('test.jpg'));
    expect(fs.readFile).toHaveBeenNthCalledWith(2, '/fallback/path/test.jpg');
  });

  it('should return 404 if file is not found in either path', async () => {
    (fs.readFile as jest.Mock).mockRejectedValue(new Error('ENOENT'));
    mockPrisma.eventPhoto.findFirst.mockResolvedValueOnce(null);

    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    const response = await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    expect(response.status).toBe(404);
  });

  it('should serve the file for an authorized session', async () => {
    (fs.readFile as jest.Mock).mockResolvedValue(Buffer.from('mock-data'));

    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    const response = await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    expect(response.status).toBe(200);
    const storageDir =
      process.env.IMAGE_STORAGE_PATH || path.join(process.cwd(), 'storage', 'donations');
    expect(fs.readFile).toHaveBeenCalledWith(path.join(storageDir, 'test.jpg'));
  });

  it('should return 404 when the file is missing for an authorized session', async () => {
    (fs.readFile as jest.Mock).mockRejectedValue(new Error('ENOENT'));
    mockPrisma.eventPhoto.findFirst.mockResolvedValue(null);

    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    const response = await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    expect(response.status).toBe(404);
  });
});

describe('GET /api/photos/[filename] when not logged in', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSession = null;
  });

  afterEach(() => {
    mockSession = { user: { name: 'Test User' } };
  });

  it('should return 401 without reading any file', async () => {
    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    const response = await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    expect(response.status).toBe(401);
    expect(fs.readFile).not.toHaveBeenCalled();
  });
});

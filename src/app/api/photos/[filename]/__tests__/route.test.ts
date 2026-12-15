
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

  it('should fall back to the stored database path when the file is not in IMAGE_STORAGE_PATH', async () => {
    const fileBuffer = Buffer.from('mock-data-fallback');
    const storageDir =
      process.env.IMAGE_STORAGE_PATH || path.join(process.cwd(), 'storage', 'donations');
    // The stored path the database points at, inside the storage directory.
    const storedPath = path.join(storageDir, 'test.jpg');

    // First read fails (not in IMAGE_STORAGE_PATH)
    (fs.readFile as jest.Mock).mockRejectedValueOnce(new Error('ENOENT'));
    // Second read succeeds (fallback path)
    (fs.readFile as jest.Mock).mockResolvedValueOnce(fileBuffer);

    // Mock prisma to return the fallback path
    mockPrisma.eventPhoto.findFirst.mockResolvedValueOnce({
      id: 1,
      eventId: 1,
      filePath: storedPath,
    });

    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    const response = await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    expect(response.status).toBe(200);
    // The lookup must be an exact match on the full path, not a suffix match.
    expect(mockPrisma.eventPhoto.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          filePath: {
            equals: storedPath,
          },
        },
      })
    );
    expect(fs.readFile).toHaveBeenNthCalledWith(1, storedPath);
    expect(fs.readFile).toHaveBeenNthCalledWith(2, storedPath);
  });

  it('should return 404 if file is not found in either path', async () => {
    (fs.readFile as jest.Mock).mockRejectedValue(new Error('ENOENT'));
    mockPrisma.eventPhoto.findFirst.mockResolvedValue(null);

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
    // P3-C: a receipt is private user data, so shared caches must never store it.
    expect(response.headers.get('Cache-Control')).toBe('private, max-age=31536000, immutable');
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

describe('GET /api/photos/[filename] path containment (P1-B)', () => {
  const storageDir =
    process.env.IMAGE_STORAGE_PATH || path.join(process.cwd(), 'storage', 'donations');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should reject a database fallback path that resolves outside the storage directory', async () => {
    // The primary read fails, so the route falls back to the database.
    (fs.readFile as jest.Mock).mockRejectedValue(new Error('ENOENT'));

    // The database returns a path outside the storage directory.
    mockPrisma.eventPhoto.findFirst.mockResolvedValue({
      id: 1,
      eventId: 1,
      filePath: '/etc/passwd',
    });

    const request = new NextRequest('http://localhost/api/photos/passwd');
    const response = await GET(request, { params: Promise.resolve({ filename: 'passwd' }) });

    // The route must refuse and never read the outside path.
    expect(response.status).toBe(404);
    expect(fs.readFile).not.toHaveBeenCalledWith('/etc/passwd');
  });

  it('should not read a database path that escapes the storage directory via traversal', async () => {
    (fs.readFile as jest.Mock).mockRejectedValue(new Error('ENOENT'));

    // A stored path that walks out of the storage directory with .. segments.
    mockPrisma.eventPhoto.findFirst.mockResolvedValue({
      id: 1,
      eventId: 1,
      filePath: path.join(storageDir, '..', '..', 'etc', 'passwd'),
    });

    const request = new NextRequest('http://localhost/api/photos/passwd');
    const response = await GET(request, { params: Promise.resolve({ filename: 'passwd' }) });

    expect(response.status).toBe(404);
    // The route must not read the escaped path; it may only ever read inside storage.
    expect(fs.readFile).not.toHaveBeenCalledWith(
      path.join(storageDir, '..', '..', 'etc', 'passwd')
    );
  });

  it('should look up the database record by exact path, not by suffix', async () => {
    (fs.readFile as jest.Mock).mockRejectedValue(new Error('ENOENT'));
    mockPrisma.eventPhoto.findFirst.mockResolvedValue({
      id: 1,
      eventId: 1,
      filePath: path.join(storageDir, 'test.jpg'),
    });

    const request = new NextRequest('http://localhost/api/photos/test.jpg');
    await GET(request, { params: Promise.resolve({ filename: 'test.jpg' }) });

    // The lookup must be an exact match on the full path, so that two records
    // sharing only a suffix (e.g. /a/test.jpg and /b/test.jpg) cannot be
    // confused with the requested file.
    expect(mockPrisma.eventPhoto.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          filePath: {
            equals: path.join(storageDir, 'test.jpg'),
          },
        },
      })
    );
    // And it must then read exactly that intended path.
    expect(fs.readFile).toHaveBeenCalledWith(path.join(storageDir, 'test.jpg'));
  });

  it('should return 400 for a filename containing a path traversal segment', async () => {
    const request = new NextRequest('http://localhost/api/photos/bad');
    const response = await GET(request, { params: Promise.resolve({ filename: '../etc/passwd' }) });

    expect(response.status).toBe(400);
    expect(fs.readFile).not.toHaveBeenCalled();
  });

  it('should return 400 for a filename containing a backslash', async () => {
    const request = new NextRequest('http://localhost/api/photos/bad');
    const response = await GET(request, { params: Promise.resolve({ filename: '..\\etc\\passwd' }) });

    expect(response.status).toBe(400);
    expect(fs.readFile).not.toHaveBeenCalled();
  });
});

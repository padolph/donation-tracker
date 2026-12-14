import path from 'path';

/**
 * Resolve `candidate` against `baseDir` and return the result only if it stays
 * inside the storage directory. Returns null when the path escapes the storage
 * directory (an absolute path such as /etc/passwd, or a ../ traversal), so the
 * caller can refuse to read or store it rather than disclosing why.
 */
export function resolveInsideStorage(baseDir: string, candidate: string): string | null {
  const resolved = path.resolve(baseDir, candidate);
  const prefix = `${path.resolve(baseDir)}${path.sep}`;
  return resolved.startsWith(prefix) ? resolved : null;
}
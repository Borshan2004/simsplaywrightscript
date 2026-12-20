import fs from 'node:fs';
import path from 'node:path';

/**
 * Returns true when a Playwright storageState file exists and is newer than maxAgeMinutes.
 */
export function isStorageStateFresh(filePath: string, maxAgeMinutes: number): boolean {
  if (!fs.existsSync(filePath)) {
    return false;
  }
  const stats = fs.statSync(filePath);
  if (stats.size === 0) {
    return false;
  }
  const ageMs = Date.now() - stats.mtimeMs;
  const maxAgeMs = maxAgeMinutes * 60 * 1000;
  return ageMs >= 0 && ageMs <= maxAgeMs;
}

/**
 * Ensures the parent directory for a storageState file exists before writing.
 */
export function ensureAuthDir(filePath: string): void {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
}

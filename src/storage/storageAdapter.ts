export interface LocalStorageAdapter {
  readStateJson(): Promise<string | null>;
  writeStateJsonAtomic(json: string): Promise<void>;
  backupCorruptStateJson(raw: string): Promise<void>;
  savePhotoFromSource(sourceUri: string, itemId: string, photoId: string): Promise<string>;
  deletePhoto(storedUri: string): Promise<void>;
  clearAllPhotos(): Promise<void>;
}

export function generateLocalId(prefix: string): string {
  const timePart = Date.now().toString(36);
  const randPart = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${timePart}-${randPart}`;
}

export function sanitizeSegment(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, '_');
}

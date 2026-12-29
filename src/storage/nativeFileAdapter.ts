import * as FileSystem from 'expo-file-system/legacy';
import { sanitizeSegment, type LocalStorageAdapter } from './storageAdapter';

const APP_DIR_NAME = 'rivian-delivery-checklist';
const STATE_FILE_NAME = 'checklist-state.json';
const STATE_TMP_NAME = 'checklist-state.json.tmp';
const PHOTOS_DIR_NAME = 'photos';

function getBaseDir(): string {
  const docDir = FileSystem.documentDirectory ?? '';
  const normalized = docDir.endsWith('/') ? docDir : `${docDir}/`;
  return `${normalized}${APP_DIR_NAME}/`;
}

async function ensureDir(dirUri: string): Promise<void> {
  const info = await FileSystem.getInfoAsync(dirUri);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(dirUri, { intermediates: true });
  }
}

export function createNativeFileAdapter(): LocalStorageAdapter {
  const baseDir = getBaseDir();
  const statePath = `${baseDir}${STATE_FILE_NAME}`;
  const tmpPath = `${baseDir}${STATE_TMP_NAME}`;
  const photosRoot = `${baseDir}${PHOTOS_DIR_NAME}/`;

  return {
    async readStateJson(): Promise<string | null> {
      await ensureDir(baseDir);
      const info = await FileSystem.getInfoAsync(statePath);
      if (!info.exists) return null;
      return FileSystem.readAsStringAsync(statePath, {
        encoding: FileSystem.EncodingType.UTF8
      });
    },

    async writeStateJsonAtomic(json: string): Promise<void> {
      await ensureDir(baseDir);
      await FileSystem.writeAsStringAsync(tmpPath, json, {
        encoding: FileSystem.EncodingType.UTF8
      });
      const existing = await FileSystem.getInfoAsync(statePath);
      if (existing.exists) {
        await FileSystem.deleteAsync(statePath, { idempotent: true });
      }
      await FileSystem.moveAsync({ from: tmpPath, to: statePath });
    },

    async backupCorruptStateJson(raw: string): Promise<void> {
      await ensureDir(baseDir);
      const backupPath = `${baseDir}checklist-state.corrupt.${Date.now()}.bak`;
      await FileSystem.writeAsStringAsync(backupPath, raw, {
        encoding: FileSystem.EncodingType.UTF8
      });
    },

    async savePhotoFromSource(
      sourceUri: string,
      itemId: string,
      photoId: string
    ): Promise<string> {
      const safeItem = sanitizeSegment(itemId);
      const safePhoto = sanitizeSegment(photoId);
      const itemDir = `${photosRoot}${safeItem}/`;
      await ensureDir(itemDir);
      const destUri = `${itemDir}${safePhoto}.jpg`;
      await FileSystem.copyAsync({ from: sourceUri, to: destUri });
      return destUri;
    },

    async deletePhoto(storedUri: string): Promise<void> {
      await FileSystem.deleteAsync(storedUri, { idempotent: true });
    },

    async clearAllPhotos(): Promise<void> {
      await FileSystem.deleteAsync(photosRoot, { idempotent: true });
    }
  };
}

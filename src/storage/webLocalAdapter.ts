import type { LocalStorageAdapter } from './storageAdapter';

const STATE_STORAGE_KEY = 'com.redbricksoftware.riviandelivery.state.v1';
const CORRUPT_BACKUP_PREFIX = 'com.redbricksoftware.riviandelivery.corrupt.';
const PHOTO_STORAGE_PREFIX = 'com.redbricksoftware.riviandelivery.photo.';

function getWebStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function createWebLocalAdapter(): LocalStorageAdapter {
  return {
    async readStateJson(): Promise<string | null> {
      const storage = getWebStorage();
      if (!storage) return null;
      return storage.getItem(STATE_STORAGE_KEY);
    },

    async writeStateJsonAtomic(json: string): Promise<void> {
      const storage = getWebStorage();
      if (!storage) return;
      storage.setItem(STATE_STORAGE_KEY, json);
    },

    async backupCorruptStateJson(raw: string): Promise<void> {
      const storage = getWebStorage();
      if (!storage) return;
      try {
        storage.setItem(`${CORRUPT_BACKUP_PREFIX}${Date.now()}`, raw);
      } catch {
        // Ignore backup quota errors in web preview
      }
    },

    async savePhotoFromSource(
      sourceUri: string,
      itemId: string,
      photoId: string
    ): Promise<string> {
      // On web preview, ImagePicker returns a data URI or blob URL.
      // Store directly in localStorage when small enough, otherwise return sourceUri.
      const storage = getWebStorage();
      if (storage && sourceUri.startsWith('data:')) {
        const key = `${PHOTO_STORAGE_PREFIX}${itemId}.${photoId}`;
        try {
          storage.setItem(key, sourceUri);
        } catch {
          // If localStorage quota is exceeded, still display the image for the session
        }
      }
      return sourceUri;
    },

    async deletePhoto(storedUri: string): Promise<void> {
      const storage = getWebStorage();
      if (!storage) return;
      const toDelete: string[] = [];
      for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i);
        if (key && key.startsWith(PHOTO_STORAGE_PREFIX)) {
          if (storage.getItem(key) === storedUri) {
            toDelete.push(key);
          }
        }
      }
      for (const key of toDelete) {
        storage.removeItem(key);
      }
    },

    async clearAllPhotos(): Promise<void> {
      const storage = getWebStorage();
      if (!storage) return;
      const toDelete: string[] = [];
      for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i);
        if (key && key.startsWith(PHOTO_STORAGE_PREFIX)) {
          toDelete.push(key);
        }
      }
      for (const key of toDelete) {
        storage.removeItem(key);
      }
    }
  };
}

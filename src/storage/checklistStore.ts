import type {
  DeliveryMeta,
  ItemRecord,
  ItemStatus,
  PersistedChecklistState,
  ThemePreference,
  UserPhoto
} from '../types';
import { generateLocalId, type LocalStorageAdapter } from './storageAdapter';

const CURRENT_VERSION = 1 as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidStatus(value: unknown): value is ItemStatus {
  return value === 'unchecked' || value === 'passed' || value === 'issue';
}

function isValidTheme(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark';
}

function sanitizePhoto(value: unknown): UserPhoto | null {
  if (!isRecord(value)) return null;
  if (typeof value.id !== 'string' || typeof value.uri !== 'string') return null;
  return {
    id: value.id,
    uri: value.uri,
    createdAt: typeof value.createdAt === 'string' ? value.createdAt : new Date().toISOString()
  };
}

function sanitizeItemRecord(value: unknown): ItemRecord | null {
  if (!isRecord(value)) return null;
  const status = isValidStatus(value.status) ? value.status : 'unchecked';
  const note = typeof value.note === 'string' ? value.note : '';
  const photos = Array.isArray(value.photos)
    ? value.photos.map(sanitizePhoto).filter((p): p is UserPhoto => p !== null)
    : [];
  const updatedAt =
    typeof value.updatedAt === 'string' ? value.updatedAt : new Date().toISOString();
  return { status, note, photos, updatedAt };
}

export function createEmptyState(now: string = new Date().toISOString()): PersistedChecklistState {
  return {
    version: CURRENT_VERSION,
    deliveryMeta: {
      vin: '',
      deliveryDate: '',
      deliveryAddress: '',
      vehicleConfig: ''
    },
    items: {},
    themePreference: 'light',
    updatedAt: now
  };
}

export function createEmptyItemRecord(now: string = new Date().toISOString()): ItemRecord {
  return {
    status: 'unchecked',
    note: '',
    photos: [],
    updatedAt: now
  };
}

export async function loadChecklistState(
  adapter: LocalStorageAdapter
): Promise<PersistedChecklistState> {
  const raw = await adapter.readStateJson();
  if (!raw) {
    return createEmptyState();
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    await adapter.backupCorruptStateJson(raw);
    return createEmptyState();
  }

  if (!isRecord(parsed) || parsed.version !== CURRENT_VERSION) {
    await adapter.backupCorruptStateJson(raw);
    return createEmptyState();
  }

  const rawMeta = isRecord(parsed.deliveryMeta) ? parsed.deliveryMeta : {};
  const deliveryMeta: DeliveryMeta = {
    vin: typeof rawMeta.vin === 'string' ? rawMeta.vin : '',
    deliveryDate: typeof rawMeta.deliveryDate === 'string' ? rawMeta.deliveryDate : '',
    deliveryAddress:
      typeof rawMeta.deliveryAddress === 'string' ? rawMeta.deliveryAddress : '',
    vehicleConfig: typeof rawMeta.vehicleConfig === 'string' ? rawMeta.vehicleConfig : ''
  };

  const items: Record<string, ItemRecord> = {};
  if (isRecord(parsed.items)) {
    for (const [key, value] of Object.entries(parsed.items)) {
      const sanitized = sanitizeItemRecord(value);
      if (sanitized) {
        items[key] = sanitized;
      }
    }
  }

  return {
    version: CURRENT_VERSION,
    deliveryMeta,
    items,
    themePreference: isValidTheme(parsed.themePreference) ? parsed.themePreference : 'light',
    updatedAt:
      typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString()
  };
}

export async function saveChecklistState(
  adapter: LocalStorageAdapter,
  state: PersistedChecklistState
): Promise<void> {
  const payload = JSON.stringify(state, null, 2);
  await adapter.writeStateJsonAtomic(payload);
}

export function setItemStatus(
  state: PersistedChecklistState,
  itemId: string,
  status: ItemStatus,
  now: string = new Date().toISOString()
): PersistedChecklistState {
  const existing = state.items[itemId] ?? createEmptyItemRecord(now);
  return {
    ...state,
    items: {
      ...state.items,
      [itemId]: {
        ...existing,
        status,
        updatedAt: now
      }
    },
    updatedAt: now
  };
}

export function toggleItemChecked(
  state: PersistedChecklistState,
  itemId: string,
  now: string = new Date().toISOString()
): PersistedChecklistState {
  const existing = state.items[itemId] ?? createEmptyItemRecord(now);
  const nextStatus: ItemStatus = existing.status === 'passed' ? 'unchecked' : 'passed';
  return setItemStatus(state, itemId, nextStatus, now);
}

export function setItemNote(
  state: PersistedChecklistState,
  itemId: string,
  note: string,
  now: string = new Date().toISOString()
): PersistedChecklistState {
  const existing = state.items[itemId] ?? createEmptyItemRecord(now);
  return {
    ...state,
    items: {
      ...state.items,
      [itemId]: {
        ...existing,
        note,
        updatedAt: now
      }
    },
    updatedAt: now
  };
}

export function addItemPhotoRecord(
  state: PersistedChecklistState,
  itemId: string,
  photo: UserPhoto,
  now: string = new Date().toISOString()
): PersistedChecklistState {
  const existing = state.items[itemId] ?? createEmptyItemRecord(now);
  return {
    ...state,
    items: {
      ...state.items,
      [itemId]: {
        ...existing,
        photos: [...existing.photos, photo],
        updatedAt: now
      }
    },
    updatedAt: now
  };
}

export function removeItemPhotoRecord(
  state: PersistedChecklistState,
  itemId: string,
  photoId: string,
  now: string = new Date().toISOString()
): { nextState: PersistedChecklistState; removedPhoto: UserPhoto | null } {
  const existing = state.items[itemId];
  if (!existing) {
    return { nextState: state, removedPhoto: null };
  }
  const removedPhoto = existing.photos.find((p) => p.id === photoId) ?? null;
  if (!removedPhoto) {
    return { nextState: state, removedPhoto: null };
  }
  return {
    nextState: {
      ...state,
      items: {
        ...state.items,
        [itemId]: {
          ...existing,
          photos: existing.photos.filter((p) => p.id !== photoId),
          updatedAt: now
        }
      },
      updatedAt: now
    },
    removedPhoto
  };
}

export function updateDeliveryMeta(
  state: PersistedChecklistState,
  meta: Partial<DeliveryMeta>,
  now: string = new Date().toISOString()
): PersistedChecklistState {
  return {
    ...state,
    deliveryMeta: {
      ...state.deliveryMeta,
      ...meta
    },
    updatedAt: now
  };
}

export function setThemePreference(
  state: PersistedChecklistState,
  themePreference: ThemePreference,
  now: string = new Date().toISOString()
): PersistedChecklistState {
  return {
    ...state,
    themePreference,
    updatedAt: now
  };
}

export async function attachPhotoToItem(
  adapter: LocalStorageAdapter,
  state: PersistedChecklistState,
  itemId: string,
  sourceUri: string
): Promise<PersistedChecklistState> {
  const now = new Date().toISOString();
  const photoId = generateLocalId('photo');
  const storedUri = await adapter.savePhotoFromSource(sourceUri, itemId, photoId);
  const nextState = addItemPhotoRecord(
    state,
    itemId,
    { id: photoId, uri: storedUri, createdAt: now },
    now
  );
  await saveChecklistState(adapter, nextState);
  return nextState;
}

export async function deletePhotoFromItem(
  adapter: LocalStorageAdapter,
  state: PersistedChecklistState,
  itemId: string,
  photoId: string
): Promise<PersistedChecklistState> {
  const { nextState, removedPhoto } = removeItemPhotoRecord(state, itemId, photoId);
  if (removedPhoto) {
    await saveChecklistState(adapter, nextState);
    await adapter.deletePhoto(removedPhoto.uri);
  }
  return nextState;
}

export async function resetChecklistState(
  adapter: LocalStorageAdapter,
  preserveTheme: ThemePreference = 'light'
): Promise<PersistedChecklistState> {
  try {
    await adapter.clearAllPhotos();
  } catch {
    // Continue resetting persisted checklist state even if photo cleanup fails
  }
  const fresh = {
    ...createEmptyState(),
    themePreference: preserveTheme
  };
  await saveChecklistState(adapter, fresh);
  return fresh;
}

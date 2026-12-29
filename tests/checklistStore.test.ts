import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  attachPhotoToItem,
  createEmptyState,
  deletePhotoFromItem,
  loadChecklistState,
  resetChecklistState,
  saveChecklistState,
  setItemNote,
  setItemStatus,
  toggleItemChecked,
  updateDeliveryMeta
} from '../src/storage/checklistStore';
import type { LocalStorageAdapter } from '../src/storage/storageAdapter';

function createMemoryAdapter() {
  let stateJson: string | null = null;
  const backups: string[] = [];
  const photos = new Map<string, string>();
  let atomicWrites = 0;

  const adapter: LocalStorageAdapter = {
    async readStateJson() {
      return stateJson;
    },
    async writeStateJsonAtomic(json) {
      atomicWrites += 1;
      stateJson = json;
    },
    async backupCorruptStateJson(raw) {
      backups.push(raw);
    },
    async savePhotoFromSource(sourceUri, itemId, photoId) {
      const storedUri = `file:///app/rivian-delivery-checklist/photos/${itemId}/${photoId}.jpg`;
      photos.set(storedUri, sourceUri);
      return storedUri;
    },
    async deletePhoto(storedUri) {
      photos.delete(storedUri);
    },
    async clearAllPhotos() {
      photos.clear();
    }
  };

  return {
    adapter,
    getStateJson: () => stateJson,
    setRawStateJson: (raw: string | null) => {
      stateJson = raw;
    },
    backups,
    photos,
    getAtomicWrites: () => atomicWrites
  };
}

function listSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...listSourceFiles(full));
    } else if (full.endsWith('.ts') || full.endsWith('.tsx')) {
      out.push(full);
    }
  }
  return out;
}

describe('checklistStore (local-only persistence)', () => {
  it('returns empty state on first launch', async () => {
    const mem = createMemoryAdapter();
    const state = await loadChecklistState(mem.adapter);
    expect(state.version).toBe(1);
    expect(state.themePreference).toBe('light');
    expect(state.items).toEqual({});
    expect(state.deliveryMeta).toEqual({
      vin: '',
      deliveryDate: '',
      deliveryAddress: '',
      vehicleConfig: ''
    });
  });

  it('persists checks, issues, notes, and delivery metadata across restarts', async () => {
    const mem = createMemoryAdapter();
    let state = createEmptyState();
    state = toggleItemChecked(state, 'before-01');
    state = setItemStatus(state, 'exterior-02', 'issue');
    state = setItemNote(state, 'exterior-02', 'Tiny scuff near rear wheel arch');
    state = updateDeliveryMeta(state, {
      vin: '7PDSGABL1RN000999',
      deliveryDate: '2026-12-28',
      deliveryAddress: '100 N Rivian Motorway, Normal, IL',
      vehicleConfig: 'R2 Performance'
    });

    await saveChecklistState(mem.adapter, state);
    expect(mem.getAtomicWrites()).toBe(1);

    // Simulate fresh app launch after phone restart
    const reloaded = await loadChecklistState(mem.adapter);
    expect(reloaded.items['before-01'].status).toBe('passed');
    expect(reloaded.items['exterior-02'].status).toBe('issue');
    expect(reloaded.items['exterior-02'].note).toBe('Tiny scuff near rear wheel arch');
    expect(reloaded.deliveryMeta.vin).toBe('7PDSGABL1RN000999');
    expect(reloaded.deliveryMeta.deliveryAddress).toBe('100 N Rivian Motorway, Normal, IL');
    expect(reloaded.deliveryMeta.vehicleConfig).toBe('R2 Performance');

    // Toggle back to unchecked
    const toggledBack = toggleItemChecked(reloaded, 'before-01');
    expect(toggledBack.items['before-01'].status).toBe('unchecked');
  });

  it('backs up corrupt JSON and recovers cleanly without throwing', async () => {
    const mem = createMemoryAdapter();
    mem.setRawStateJson('{not-valid-json');

    const recovered = await loadChecklistState(mem.adapter);
    expect(mem.backups).toEqual(['{not-valid-json']);
    expect(recovered.items).toEqual({});
  });

  it('copies photos into managed local storage, deletes individually, and clears on reset', async () => {
    const mem = createMemoryAdapter();
    let state = createEmptyState();

    state = await attachPhotoToItem(
      mem.adapter,
      state,
      'exterior-02',
      'file:///tmp/camera-cache-1.jpg'
    );
    expect(mem.photos.size).toBe(1);
    const photo = state.items['exterior-02'].photos[0];
    expect(photo.uri).toContain('/photos/exterior-02/');

    // Reload from disk and ensure photo link survives restart
    const reloaded = await loadChecklistState(mem.adapter);
    expect(reloaded.items['exterior-02'].photos).toHaveLength(1);

    // Delete single photo
    const afterDelete = await deletePhotoFromItem(
      mem.adapter,
      reloaded,
      'exterior-02',
      photo.id
    );
    expect(afterDelete.items['exterior-02'].photos).toHaveLength(0);
    expect(mem.photos.size).toBe(0);

    // Attach again and verify reset clears both state and local photos
    const withPhoto = await attachPhotoToItem(
      mem.adapter,
      afterDelete,
      'frunk-01',
      'file:///tmp/camera-cache-2.jpg'
    );
    expect(mem.photos.size).toBe(1);
    expect(withPhoto.items['frunk-01'].photos).toHaveLength(1);

    const reset = await resetChecklistState(mem.adapter, 'dark');
    expect(mem.photos.size).toBe(0);
    expect(reset.items).toEqual({});
    expect(reset.themePreference).toBe('dark');

    const defaultReset = await resetChecklistState(mem.adapter);
    expect(defaultReset.themePreference).toBe('light');
  });

  it('clears items, notes, delivery metadata, and photos even if clearAllPhotos fails', async () => {
    const mem = createMemoryAdapter();
    let state = createEmptyState();
    state = toggleItemChecked(state, 'before-01');
    state = setItemStatus(state, 'exterior-02', 'issue');
    state = setItemNote(state, 'exterior-02', 'Scuff on bumper');
    state = updateDeliveryMeta(state, {
      vin: '7PDSGABL1RN000999',
      deliveryDate: '2026-12-28',
      deliveryAddress: '100 N Rivian Motorway, Normal, IL',
      vehicleConfig: 'R2 Performance'
    });
    state = await attachPhotoToItem(
      mem.adapter,
      state,
      'exterior-02',
      'file:///tmp/camera-cache-3.jpg'
    );

    const reset = await resetChecklistState(mem.adapter);
    expect(mem.photos.size).toBe(0);
    expect(reset.items).toEqual({});
    expect(reset.deliveryMeta).toEqual({
      vin: '',
      deliveryDate: '',
      deliveryAddress: '',
      vehicleConfig: ''
    });

    const reloaded = await loadChecklistState(mem.adapter);
    expect(reloaded.items).toEqual({});
    expect(reloaded.deliveryMeta).toEqual({
      vin: '',
      deliveryDate: '',
      deliveryAddress: '',
      vehicleConfig: ''
    });

    // Simulate photo directory cleanup failure on reset
    const flakyAdapter: LocalStorageAdapter = {
      ...mem.adapter,
      async clearAllPhotos() {
        throw new Error('Directory missing');
      }
    };
    await saveChecklistState(flakyAdapter, state);
    const resetAfterFailure = await resetChecklistState(flakyAdapter);
    expect(resetAfterFailure.items).toEqual({});
    expect(resetAfterFailure.deliveryMeta).toEqual({
      vin: '',
      deliveryDate: '',
      deliveryAddress: '',
      vehicleConfig: ''
    });

    const reloadedAfterFailure = await loadChecklistState(flakyAdapter);
    expect(reloadedAfterFailure.items).toEqual({});
    expect(reloadedAfterFailure.deliveryMeta).toEqual({
      vin: '',
      deliveryDate: '',
      deliveryAddress: '',
      vehicleConfig: ''
    });
  });

  it('contains zero network/cloud sync calls in src/', () => {
    const srcRoot = join(process.cwd(), 'src');
    const files = listSourceFiles(srcRoot);
    expect(files.length).toBeGreaterThan(0);

    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      expect(content).not.toMatch(/\bfetch\s*\(/);
      expect(content).not.toMatch(/\baxios\b/);
      expect(content).not.toMatch(/\bXMLHttpRequest\b/);
      expect(content).not.toMatch(/firebase|supabase|icloud|cloudkit/i);
    }
  });
});

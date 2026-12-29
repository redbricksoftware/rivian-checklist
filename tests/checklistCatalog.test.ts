import { describe, expect, it } from 'vitest';
import {
  ALL_CHECKLIST_ITEMS,
  CHECKLIST_SECTIONS,
  TOTAL_CHECKLIST_ITEMS,
  findChecklistItem
} from '../src/data/checklistCatalog';
import { REFERENCE_PHOTOS } from '../src/data/referencePhotos';
import { CHECKLIST_CREDIT, REPO_URL } from '../src/data/credits';

describe('checklistCatalog', () => {
  it('contains all 19 sections in exact order', () => {
    expect(CHECKLIST_SECTIONS).toHaveLength(19);
    expect(CHECKLIST_SECTIONS.map((s) => s.title)).toEqual([
      'BEFORE ACCEPTING DELIVERY',
      'EXTERIOR',
      'WHEELS AND TIRES',
      'DOORS, SEALS, AND OPENINGS',
      'FRUNK',
      'CAMERAS AND EXTERIOR LIGHTS',
      'INTERIOR',
      'SEATS, DOORS, AND SAFETY',
      'REAR CARGO AREA',
      'RIVIAN ACCESSORIES',
      'SOFTWARE AND CENTER DISPLAY',
      'AUTONOMY / DRIVER ASSISTANCE',
      'NAVIGATION AND CHARGING',
      'MUSIC AND CONNECTIVITY',
      'KEYS AND DRIVERS',
      'GEAR GUARD',
      'RESETS',
      'RIVIAN APP',
      'IF YOU FIND A PROBLEM'
    ]);
  });

  it('contains exactly 141 items with unique IDs and non-empty labels', () => {
    expect(ALL_CHECKLIST_ITEMS).toHaveLength(141);
    expect(TOTAL_CHECKLIST_ITEMS).toBe(141);

    const ids = ALL_CHECKLIST_ITEMS.map((item) => item.id);
    expect(new Set(ids).size).toBe(141);

    for (const item of ALL_CHECKLIST_ITEMS) {
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.referenceHint.trim().length).toBeGreaterThan(0);
    }
  });

  it('matches REFERENCE_PHOTOS manifest keys 1:1 with catalog IDs', () => {
    const catalogIds = ALL_CHECKLIST_ITEMS.map((item) => item.id).sort();
    const manifestIds = Object.keys(REFERENCE_PHOTOS).sort();
    expect(manifestIds).toEqual(catalogIds);
  });

  it('preserves key verbatim items across sections', () => {
    expect(findChecklistItem('before-01')?.item.title).toBe(
      'Confirm the VIN matches your paperwork'
    );
    expect(findChecklistItem('accessories-01')?.item.title).toBe(
      'Test the Rivian flashlight'
    );
    expect(findChecklistItem('resets-02')?.item.title).toBe(
      'Know where the vehicle restart option is in Settings > Maintenance'
    );
    expect(findChecklistItem('app-14')?.item.title).toBe(
      'Check Gear Guard Live View'
    );
    expect(findChecklistItem('problem-07')?.item.title).toBe(
      'Select an available appointment'
    );
    expect(findChecklistItem('does-not-exist')).toBeNull();
  });

  it('includes attribution credit, YouTube guide URL, and GitHub repo URL', () => {
    expect(CHECKLIST_CREDIT.author).toBe('Dominic Wilkerson');
    expect(CHECKLIST_CREDIT.videoUrl).toBe('https://www.youtube.com/watch?v=uBdKOxAVSII');
    expect(REPO_URL).toBe('https://github.com/redbricksoftware/rivian-checklist');
  });
});

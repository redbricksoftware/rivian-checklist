import { describe, expect, it } from 'vitest';
import { CHECKLIST_SECTIONS } from '../src/data/checklistCatalog';
import {
  buildIssuesSummaryText,
  computeDeliverySetupProgress,
  computeProgress,
  computeSectionProgress,
  filterSections,
  getFlaggedItems,
  matchesDeliverySetupSearch
} from '../src/logic/checklistMetrics';
import type { ItemRecord } from '../src/types';

const now = '2026-12-28T18:00:00.000Z';

function makeRecord(overrides: Partial<ItemRecord>): ItemRecord {
  return {
    status: 'unchecked',
    note: '',
    photos: [],
    updatedAt: now,
    ...overrides
  };
}

describe('checklistMetrics', () => {
  it('computes zero progress on empty state', () => {
    const progress = computeProgress(CHECKLIST_SECTIONS, {});
    expect(progress).toEqual({
      total: 141,
      passed: 0,
      issues: 0,
      checked: 0,
      remaining: 141,
      withPhotos: 0,
      percent: 0
    });
  });

  it('computes mixed passed, issue, and photo counts', () => {
    const items: Record<string, ItemRecord> = {
      'before-01': makeRecord({ status: 'passed' }),
      'before-02': makeRecord({
        status: 'issue',
        note: 'Missing second key card',
        photos: [{ id: 'p1', uri: 'local://p1.jpg', createdAt: now }]
      }),
      'exterior-01': makeRecord({
        status: 'unchecked',
        photos: [{ id: 'p2', uri: 'local://p2.jpg', createdAt: now }]
      })
    };

    const progress = computeProgress(CHECKLIST_SECTIONS, items);
    expect(progress.total).toBe(141);
    expect(progress.passed).toBe(1);
    expect(progress.issues).toBe(1);
    expect(progress.checked).toBe(2);
    expect(progress.remaining).toBe(139);
    expect(progress.withPhotos).toBe(2);
    expect(progress.percent).toBe(Math.round((2 / 141) * 100));

    const beforeProgress = computeSectionProgress(CHECKLIST_SECTIONS[0], items);
    expect(beforeProgress).toEqual({
      total: 4,
      passed: 1,
      issues: 1,
      checked: 2
    });
  });

  it('filters by mode and case-insensitive search query', () => {
    const items: Record<string, ItemRecord> = {
      'before-01': makeRecord({ status: 'passed' }),
      'exterior-02': makeRecord({ status: 'issue', note: 'Small paint chip on hood' }),
      'wheels-01': makeRecord({
        status: 'passed',
        photos: [{ id: 'p1', uri: 'local://wheel.jpg', createdAt: now }]
      })
    };

    expect(filterSections(CHECKLIST_SECTIONS, items, 'all', '')).toHaveLength(19);

    const passed = filterSections(CHECKLIST_SECTIONS, items, 'passed', '');
    expect(passed.map((s) => s.id)).toEqual(['before', 'wheels']);

    const issues = filterSections(CHECKLIST_SECTIONS, items, 'issues', '');
    expect(issues.map((s) => s.id)).toEqual(['exterior']);

    const photos = filterSections(CHECKLIST_SECTIONS, items, 'photos', '');
    expect(photos.map((s) => s.id)).toEqual(['wheels']);

    const remaining = filterSections(CHECKLIST_SECTIONS, items, 'remaining', '');
    expect(remaining.flatMap((s) => s.items)).toHaveLength(138);

    const searchNote = filterSections(CHECKLIST_SECTIONS, items, 'all', 'paint chip');
    expect(searchNote).toHaveLength(1);
    expect(searchNote[0].items[0].id).toBe('exterior-02');

    const searchSection = filterSections(CHECKLIST_SECTIONS, items, 'all', 'frunk');
    expect(searchSection.map((s) => s.id)).toEqual(['frunk', 'app']);
    expect(searchSection[0].items).toHaveLength(8);
    expect(searchSection[1].items.map((item) => item.id)).toEqual(['app-05']);
  });

  it('builds a clean issues summary text with metadata and photo counts', () => {
    const items: Record<string, ItemRecord> = {
      'exterior-03': makeRecord({
        status: 'issue',
        note: 'Passenger door gap slightly wider at bottom',
        photos: [{ id: 'p1', uri: 'local://gap.jpg', createdAt: now }]
      }),
      'accessories-03': makeRecord({ status: 'issue' })
    };

    const flagged = getFlaggedItems(CHECKLIST_SECTIONS, items);
    expect(flagged).toHaveLength(2);

    const report = buildIssuesSummaryText(
      {
        vin: '7PDSGABL1RN000123',
        deliveryDate: '2026-12-28',
        deliveryAddress: '100 N Rivian Motorway, Normal, IL',
        vehicleConfig: 'R2 Performance'
      },
      flagged
    );

    expect(report).toContain('VIN: 7PDSGABL1RN000123');
    expect(report).toContain('Delivery Date: 2026-12-28');
    expect(report).toContain('Delivery Location: 100 N Rivian Motorway, Normal, IL');
    expect(report).toContain('Flagged Items (2):');
    expect(report).toContain('[EXTERIOR]');
    expect(report).toContain('1 photo attached locally');
    expect(report).toContain('Passenger door gap slightly wider at bottom');
    expect(report).toContain('[RIVIAN ACCESSORIES]');

    const emptyReport = buildIssuesSummaryText(
      { vin: '', deliveryDate: '', deliveryAddress: '', vehicleConfig: '' },
      []
    );
    expect(emptyReport).toContain('No issues flagged.');
  });

  it('computes Section 0 delivery setup progress', () => {
    expect(
      computeDeliverySetupProgress({
        vin: '',
        deliveryDate: '   ',
        deliveryAddress: '',
        vehicleConfig: ''
      })
    ).toEqual({ filled: 0, total: 4, complete: false });

    expect(
      computeDeliverySetupProgress({
        vin: '7PDSGABL1RN000123',
        deliveryDate: '',
        deliveryAddress: '',
        vehicleConfig: ''
      })
    ).toEqual({ filled: 1, total: 4, complete: false });

    expect(
      computeDeliverySetupProgress({
        vin: '7PDSGABL1RN000123',
        deliveryDate: '2026-12-28',
        deliveryAddress: '100 N Rivian Motorway, Normal, IL',
        vehicleConfig: 'R2 Performance'
      })
    ).toEqual({ filled: 4, total: 4, complete: true });
  });

  it('matches Section 0 search queries accurately', () => {
    const meta = {
      vin: '7PDSGABL1RN000123',
      deliveryDate: '2026-12-28',
      deliveryAddress: '100 N Rivian Motorway, Normal, IL',
      vehicleConfig: 'R2 Performance'
    };

    expect(matchesDeliverySetupSearch(meta, '')).toBe(true);
    expect(matchesDeliverySetupSearch(meta, 'vin')).toBe(true);
    expect(matchesDeliverySetupSearch(meta, 'delivery date')).toBe(true);
    expect(matchesDeliverySetupSearch(meta, 'address')).toBe(true);
    expect(matchesDeliverySetupSearch(meta, 'normal, il')).toBe(true);
    expect(matchesDeliverySetupSearch(meta, 'section 0')).toBe(true);
    expect(matchesDeliverySetupSearch(meta, 'rn000123')).toBe(true);
    expect(matchesDeliverySetupSearch(meta, 'frunk')).toBe(false);
  });
});

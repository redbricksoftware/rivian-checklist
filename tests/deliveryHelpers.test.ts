import { describe, expect, it } from 'vitest';
import { ALL_VEHICLE_TRIMS, VEHICLE_TRIM_GROUPS } from '../src/data/vehicleTrims';
import {
  buildCalendarMonthGrid,
  buildMapsUrl,
  formatDisplayDate,
  parseIsoDate,
  toIsoDate
} from '../src/logic/deliveryHelpers';

describe('deliveryHelpers', () => {
  it('builds platform-appropriate Maps URLs and returns null for empty addresses', () => {
    expect(buildMapsUrl('   ', 'ios')).toBeNull();
    expect(buildMapsUrl('', 'web')).toBeNull();

    expect(buildMapsUrl('100 N Rivian Motorway, Normal, IL', 'ios')).toBe(
      'https://maps.apple.com/?q=100%20N%20Rivian%20Motorway%2C%20Normal%2C%20IL'
    );
    expect(buildMapsUrl('100 N Rivian Motorway, Normal, IL', 'android')).toBe(
      'https://www.google.com/maps/search/?api=1&query=100%20N%20Rivian%20Motorway%2C%20Normal%2C%20IL'
    );
    expect(buildMapsUrl('100 N Rivian Motorway, Normal, IL', 'web')).toBe(
      'https://www.google.com/maps/search/?api=1&query=100%20N%20Rivian%20Motorway%2C%20Normal%2C%20IL'
    );
  });

  it('parses, formats, and round-trips ISO dates', () => {
    expect(parseIsoDate('2026-12-28')).toEqual({ year: 2026, month: 11, day: 28 });
    expect(parseIsoDate('2026-02-31')).toBeNull();
    expect(parseIsoDate('not-a-date')).toBeNull();

    expect(toIsoDate(2026, 11, 28)).toBe('2026-12-28');
    expect(toIsoDate(2027, 0, 5)).toBe('2027-01-05');

    expect(formatDisplayDate('2026-12-28')).toBe('Mon, Dec 28, 2026');
    expect(formatDisplayDate('')).toBe('');
    expect(formatDisplayDate('Next Tuesday')).toBe('Next Tuesday');
  });

  it('builds a valid Sunday-aligned calendar grid for a month', () => {
    // Dec 2026 starts on Tuesday (index 2) and has 31 days
    const grid = buildCalendarMonthGrid(2026, 11);
    expect(grid.length % 7).toBe(0);
    expect(grid[0]).toBeNull();
    expect(grid[1]).toBeNull();
    expect(grid[2]).toBe(1);
    expect(grid.filter((d) => d !== null)).toHaveLength(31);
    expect(grid[grid.length - 1]).toBeNull();
  });

  it('includes the full Rivian model and trim lineup', () => {
    expect(VEHICLE_TRIM_GROUPS.map((g) => g.title)).toEqual([
      'Rivian R2',
      'Rivian R1S',
      'Rivian R1T',
      'Upcoming & Commercial'
    ]);

    expect(ALL_VEHICLE_TRIMS.map((t) => t.label)).toEqual([
      'R2 Standard',
      'R2 Premium',
      'R2 Performance',
      'R1S Premium (Dual)',
      'R1S Performance (Tri)',
      'R1S Quad',
      'R1T Premium (Dual)',
      'R1T Performance (Tri)',
      'R1T Quad',
      'R3',
      'R3X',
      'Rivian Commercial Van (EDV)'
    ]);
  });
});

export interface ParsedIsoDate {
  year: number;
  month: number; // 0-indexed (0 = January, 11 = December)
  day: number;
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
];
export const MONTH_NAMES_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

export function buildMapsUrl(address: string, platform: string): string | null {
  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return null;
  }
  const encoded = encodeURIComponent(trimmed);
  if (platform === 'ios') {
    return `https://maps.apple.com/?q=${encoded}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encoded}`;
}

export function parseIsoDate(iso: string): ParsedIsoDate | null {
  const match = ISO_DATE_RE.exec(iso.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);

  if (month < 0 || month > 11 || day < 1 || day > 31) {
    return null;
  }

  const check = new Date(year, month, day);
  if (
    check.getFullYear() !== year ||
    check.getMonth() !== month ||
    check.getDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

export function toIsoDate(year: number, month: number, day: number): string {
  const y = String(year).padStart(4, '0');
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(iso: string): string {
  const trimmed = iso.trim();
  if (trimmed.length === 0) return '';
  const parsed = parseIsoDate(trimmed);
  if (!parsed) return trimmed;
  const dateObj = new Date(parsed.year, parsed.month, parsed.day);
  const weekday = WEEKDAY_NAMES[dateObj.getDay()];
  const monthName = MONTH_NAMES_SHORT[parsed.month];
  return `${weekday}, ${monthName} ${parsed.day}, ${parsed.year}`;
}

export function buildCalendarMonthGrid(
  year: number,
  month: number
): Array<number | null> {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: Array<number | null> = [];
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

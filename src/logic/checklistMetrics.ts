import type {
  ChecklistSection,
  DeliveryMeta,
  FilterMode,
  FlaggedItemEntry,
  ItemRecord,
  ProgressStats,
  SectionProgressStats
} from '../types';

export function getItemStatus(
  items: Record<string, ItemRecord>,
  itemId: string
): ItemRecord['status'] {
  return items[itemId]?.status ?? 'unchecked';
}

export function computeSectionProgress(
  section: ChecklistSection,
  items: Record<string, ItemRecord>
): SectionProgressStats {
  let passed = 0;
  let issues = 0;
  for (const item of section.items) {
    const status = getItemStatus(items, item.id);
    if (status === 'passed') passed += 1;
    else if (status === 'issue') issues += 1;
  }
  return {
    total: section.items.length,
    passed,
    issues,
    checked: passed + issues
  };
}

export function computeProgress(
  sections: ChecklistSection[],
  items: Record<string, ItemRecord>
): ProgressStats {
  let total = 0;
  let passed = 0;
  let issues = 0;
  let withPhotos = 0;

  for (const section of sections) {
    for (const item of section.items) {
      total += 1;
      const record = items[item.id];
      if (!record) continue;
      if (record.status === 'passed') passed += 1;
      else if (record.status === 'issue') issues += 1;
      if (record.photos.length > 0) withPhotos += 1;
    }
  }

  const checked = passed + issues;
  const remaining = Math.max(0, total - checked);
  const percent = total > 0 ? Math.round((checked / total) * 100) : 0;

  return {
    total,
    passed,
    issues,
    checked,
    remaining,
    withPhotos,
    percent
  };
}

export function filterSections(
  sections: ChecklistSection[],
  items: Record<string, ItemRecord>,
  filterMode: FilterMode,
  searchQuery: string
): ChecklistSection[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return sections
    .map((section) => {
      const sectionMatchesQuery =
        normalizedQuery.length === 0 ||
        section.title.toLowerCase().includes(normalizedQuery);

      const matchingItems = section.items.filter((item) => {
        const record = items[item.id];
        const status = record?.status ?? 'unchecked';
        const note = record?.note ?? '';
        const photoCount = record?.photos.length ?? 0;

        let modeMatch = true;
        if (filterMode === 'remaining') modeMatch = status === 'unchecked';
        else if (filterMode === 'passed') modeMatch = status === 'passed';
        else if (filterMode === 'issues') modeMatch = status === 'issue';
        else if (filterMode === 'photos') modeMatch = photoCount > 0;

        if (!modeMatch) return false;

        if (normalizedQuery.length === 0) return true;
        if (sectionMatchesQuery) return true;
        return (
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.referenceHint.toLowerCase().includes(normalizedQuery) ||
          note.toLowerCase().includes(normalizedQuery)
        );
      });

      if (matchingItems.length === 0) {
        return null;
      }

      return {
        ...section,
        items: matchingItems
      };
    })
    .filter((section): section is ChecklistSection => section !== null);
}

export function getFlaggedItems(
  sections: ChecklistSection[],
  items: Record<string, ItemRecord>
): FlaggedItemEntry[] {
  const flagged: FlaggedItemEntry[] = [];
  for (const section of sections) {
    for (const item of section.items) {
      const record = items[item.id];
      if (record && record.status === 'issue') {
        flagged.push({
          sectionId: section.id,
          sectionTitle: section.title,
          item,
          record
        });
      }
    }
  }
  return flagged;
}

export function buildIssuesSummaryText(
  deliveryMeta: DeliveryMeta,
  flaggedItems: FlaggedItemEntry[]
): string {
  const lines: string[] = ['Rivian R2 Delivery Inspection — Issues Summary'];
  if (deliveryMeta.vin.trim()) {
    lines.push(`VIN: ${deliveryMeta.vin.trim()}`);
  }
  if (deliveryMeta.deliveryDate.trim()) {
    lines.push(`Delivery Date: ${deliveryMeta.deliveryDate.trim()}`);
  }
  if (deliveryMeta.deliveryAddress.trim()) {
    lines.push(`Delivery Location: ${deliveryMeta.deliveryAddress.trim()}`);
  }
  if (deliveryMeta.vehicleConfig.trim()) {
    lines.push(`Configuration: ${deliveryMeta.vehicleConfig.trim()}`);
  }
  lines.push('');

  if (flaggedItems.length === 0) {
    lines.push('No issues flagged.');
    return lines.join('\n');
  }

  lines.push(`Flagged Items (${flaggedItems.length}):`);
  let currentSection = '';
  for (const entry of flaggedItems) {
    if (entry.sectionTitle !== currentSection) {
      currentSection = entry.sectionTitle;
      lines.push('');
      lines.push(`[${currentSection}]`);
    }
    const photoLabel =
      entry.record.photos.length > 0
        ? ` (${entry.record.photos.length} photo${entry.record.photos.length === 1 ? '' : 's'} attached locally)`
        : '';
    lines.push(`- ${entry.item.title}${photoLabel}`);
    if (entry.record.note.trim()) {
      lines.push(`  Note: ${entry.record.note.trim()}`);
    }
  }

  return lines.join('\n');
}

export interface DeliverySetupProgress {
  filled: number;
  total: 4;
  complete: boolean;
}

export function computeDeliverySetupProgress(
  meta: DeliveryMeta
): DeliverySetupProgress {
  const filled =
    (meta.vin.trim().length > 0 ? 1 : 0) +
    (meta.deliveryDate.trim().length > 0 ? 1 : 0) +
    (meta.deliveryAddress.trim().length > 0 ? 1 : 0) +
    (meta.vehicleConfig.trim().length > 0 ? 1 : 0);

  return {
    filled,
    total: 4,
    complete: filled === 4
  };
}

const DELIVERY_SETUP_KEYWORDS = [
  'section 0',
  'delivery setup',
  'vin',
  'delivery date',
  'address',
  'location',
  'maps',
  'configuration',
  'trim',
  'settings'
];

export function matchesDeliverySetupSearch(
  meta: DeliveryMeta,
  searchQuery: string
): boolean {
  const q = searchQuery.trim().toLowerCase();
  if (q.length === 0) return true;

  if (DELIVERY_SETUP_KEYWORDS.some((kw) => kw.includes(q))) {
    return true;
  }

  return (
    meta.vin.toLowerCase().includes(q) ||
    meta.deliveryDate.toLowerCase().includes(q) ||
    meta.deliveryAddress.toLowerCase().includes(q) ||
    meta.vehicleConfig.toLowerCase().includes(q)
  );
}

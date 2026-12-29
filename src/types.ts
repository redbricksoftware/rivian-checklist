export type ItemStatus = 'unchecked' | 'passed' | 'issue';

export type ThemePreference = 'system' | 'light' | 'dark';

export type FilterMode = 'all' | 'remaining' | 'passed' | 'issues' | 'photos';

export interface UserPhoto {
  id: string;
  uri: string;
  createdAt: string;
}

export interface ItemRecord {
  status: ItemStatus;
  note: string;
  photos: UserPhoto[];
  updatedAt: string;
}

export interface DeliveryMeta {
  vin: string;
  deliveryDate: string;
  deliveryAddress: string;
  vehicleConfig: string;
}

export interface PersistedChecklistState {
  version: 1;
  deliveryMeta: DeliveryMeta;
  items: Record<string, ItemRecord>;
  themePreference: ThemePreference;
  updatedAt: string;
}

export interface ChecklistItem {
  id: string;
  sectionId: string;
  title: string;
  referenceHint: string;
}

export interface ChecklistSection {
  id: string;
  title: string;
  icon: string;
  items: ChecklistItem[];
}

export interface ProgressStats {
  total: number;
  passed: number;
  issues: number;
  checked: number;
  remaining: number;
  withPhotos: number;
  percent: number;
}

export interface SectionProgressStats {
  total: number;
  passed: number;
  issues: number;
  checked: number;
}

export interface FlaggedItemEntry {
  sectionId: string;
  sectionTitle: string;
  item: ChecklistItem;
  record: ItemRecord;
}

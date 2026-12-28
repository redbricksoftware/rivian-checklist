export interface ThemeColors {
  isDark: boolean;
  background: string;
  surface: string;
  surfaceAlt: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primarySoft: string;
  primaryText: string;
  accent: string;
  accentSoft: string;
  brand: string;
  brandSoft: string;
  issue: string;
  issueSoft: string;
  issueBorder: string;
  overlay: string;
  statusBarStyle: 'light' | 'dark';
}

export const LIGHT_THEME: ThemeColors = {
  isDark: false,
  background: '#F4F3EE',
  surface: '#FFFFFF',
  surfaceAlt: '#ECEAE2',
  surfaceElevated: '#FFFFFF',
  border: '#E2E0D8',
  borderStrong: '#CBC7BB',
  text: '#18201C',
  textSecondary: '#47534C',
  textMuted: '#6F7A73',
  primary: '#1E4D3B',
  primarySoft: '#E3EFE9',
  primaryText: '#FFFFFF',
  accent: '#D99B26',
  accentSoft: '#FBF2DE',
  brand: '#B83B2A',
  brandSoft: '#FAEAE7',
  issue: '#B83B2A',
  issueSoft: '#FCEBE8',
  issueBorder: '#E7B7AF',
  overlay: 'rgba(14, 20, 18, 0.72)',
  statusBarStyle: 'dark'
};

export const DARK_THEME: ThemeColors = {
  isDark: true,
  background: '#0E1412',
  surface: '#17201C',
  surfaceAlt: '#1F2B26',
  surfaceElevated: '#202D27',
  border: '#283630',
  borderStrong: '#384A42',
  text: '#F2F4F2',
  textSecondary: '#B8C4BE',
  textMuted: '#86968E',
  primary: '#38A169',
  primarySoft: '#193528',
  primaryText: '#0A120E',
  accent: '#E8B341',
  accentSoft: '#352B14',
  brand: '#E05A47',
  brandSoft: '#381E1A',
  issue: '#E05A47',
  issueSoft: '#3B201B',
  issueBorder: '#69342C',
  overlay: 'rgba(0, 0, 0, 0.85)',
  statusBarStyle: 'light'
};

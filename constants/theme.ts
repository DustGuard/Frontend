export type ThemeMode = 'light' | 'dark';
export type AccentName = 'hydroCobalt' | 'signalRed' | 'siteAmber' | 'warmstone';

type AccentColors = {
  background: string;
  foreground: string;
};

export type AppTheme = {
  mode: ThemeMode;
  accentName: AccentName;
  colors: {
    pageBackground: string;
    cardBackground: string;
    inputBackground: string;
    tabBarBackground: string;
    textPrimary: string;
    textMuted: string;
    border: string;
    accent: string;
    accentText: string;
    inactive: string;
    controlFill: string;
    statusGood: string;
    statusWarning: string;
    statusError: string;
    statusErrorText: string;
  };
};

const modeColors = {
  light: {
    pageBackground: '#faf8f1',
    cardBackground: '#f3f1e9',
    inputBackground: '#ffffff',
    tabBarBackground: '#2e302d',
    textPrimary: '#242522',
    textMuted: '#4c505d',
    border: '#c4c9d8',
    inactive: '#d8d7d1',
    controlFill: '#ffffff',
    statusGood: '#32875e',
    statusWarning: '#bf2b24',
    statusError: '#c62822',
    statusErrorText: '#ffffff',
  },
  dark: {
    pageBackground: '#11120f',
    cardBackground: '#1d1e1b',
    inputBackground: '#10110f',
    tabBarBackground: '#292a27',
    textPrimary: '#e5e3dc',
    textMuted: '#c5c8d1',
    border: '#444752',
    inactive: '#373833',
    controlFill: '#f2f1ec',
    statusGood: '#83c9a7',
    statusWarning: '#ffaaa0',
    statusError: '#ffb0a5',
    statusErrorText: '#7d0906',
  },
} satisfies Record<ThemeMode, Omit<AppTheme['colors'], 'accent' | 'accentText'>>;

const accentPalette: Record<AccentName, Record<ThemeMode, AccentColors>> = {
  hydroCobalt: {
    light: { background: '#0647ae', foreground: '#ffffff' },
    dark: { background: '#afc2ff', foreground: '#082450' },
  },
  signalRed: {
    light: { background: '#bf2b24', foreground: '#ffffff' },
    dark: { background: '#ffaaa0', foreground: '#4d0b08' },
  },
  siteAmber: {
    light: { background: '#a26700', foreground: '#ffffff' },
    dark: { background: '#e7bb60', foreground: '#3d2a05' },
  },
  warmstone: {
    light: { background: '#67594d', foreground: '#ffffff' },
    dark: { background: '#c8b8a8', foreground: '#30271f' },
  },
};

export function createAppTheme(mode: ThemeMode, accentName: AccentName): AppTheme {
  const accentColors = accentPalette[accentName][mode];

  return {
    mode,
    accentName,
    colors: {
      ...modeColors[mode],
      accent: accentColors.background,
      accentText: accentColors.foreground,
    },
  };
}

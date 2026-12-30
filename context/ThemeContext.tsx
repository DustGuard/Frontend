import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import { createAppTheme, type AccentName, type AppTheme, type ThemeMode } from '@/constants/theme';

type ThemeContextValue = {
  theme: AppTheme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  accentName: AccentName;
  setAccentName: (accentName: AccentName) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const systemColorScheme = useSystemColorScheme();
  const [mode, setMode] = useState<ThemeMode>(systemColorScheme === 'dark' ? 'dark' : 'light');
  const [accentName, setAccentName] = useState<AccentName>('hydroCobalt');
  const theme = useMemo(() => createAppTheme(mode, accentName), [mode, accentName]);

  const value = useMemo(
    () => ({ theme, mode, setMode, accentName, setAccentName }),
    [theme, mode, accentName],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useAppTheme must be used inside AppThemeProvider');
  return context;
}

import { useAppTheme } from '@/context/ThemeContext';

export const useColorScheme = () => {
  return useAppTheme().mode;
};

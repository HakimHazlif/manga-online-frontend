'use client';

import { useAppSelector } from '@/hooks/globalStateHooks';
import { theme } from '@/store/slices/user.slice';
import { ThemeStatus } from '@/types/user.enum';
import { createContext, ReactNode, useContext, useEffect } from 'react';

type ThemeContextType = {
  theme: ThemeStatus;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: ThemeStatus.Dark,
});

const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const themeUser = useAppSelector(theme) as ThemeStatus;

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) &&
          window.matchMedia('(prefers-color-scheme: dark)').matches),
    );
  }, [themeUser]);

  return (
    <ThemeContext.Provider value={{ theme: themeUser }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => {
  const { theme } = useContext(ThemeContext);

  return theme;
};

export { ThemeProvider, useTheme };

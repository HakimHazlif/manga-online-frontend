'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { UserApiService } from '@/features/user/services/user.api.service';
import { authStatus, isLoggedIn, theme } from '@/store/slices/user.slice';
import { ThemeStatus } from '@/features/user/enums/user.enum';
import { createContext, ReactNode, useContext, useEffect } from 'react';
import { ThemeContextType } from '@/features/user/types/themeContext';
import { useQueryClient } from '@tanstack/react-query';

export const SessionContext = createContext<ThemeContextType>({
  theme: ThemeStatus.Dark,
});

const SessionProvider = ({ children }: { children: ReactNode }) => {
  const client = useQueryClient();
  const dispatch = useAppDispatch();
  const isLogged = useAppSelector(isLoggedIn);
  const themeUser = useAppSelector(theme) as ThemeStatus;
  const status = useAppSelector(authStatus);

  useEffect(() => {
    if (!isLogged && status === 'idle') {
      dispatch(UserApiService.getMe());
    }
  }, []); // don't add any dependency, because we dispatch setUser only once on app mount

  useEffect(() => {
    if (isLogged) {
      client.invalidateQueries({ queryKey: ['userMangaRating'], exact: false });
    }
  }, [isLogged]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) &&
          window.matchMedia('(prefers-color-scheme: dark)').matches),
    );
  }, [themeUser]);

  return (
    <SessionContext.Provider value={{ theme: themeUser }}>
      {children}
    </SessionContext.Provider>
  );
};

const useSession = () => {
  const { theme } = useContext(SessionContext);

  return theme;
};

export { SessionProvider, useSession };

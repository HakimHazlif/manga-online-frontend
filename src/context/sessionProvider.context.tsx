'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { UserApiService } from '@/services/user/user.api.service';
import { authStatus, isLoggedIn, theme } from '@/store/slices/user.slice';
import { ThemeContextType } from '@/types/contextsValues.type';
import { ThemeStatus } from '@/types/user.enum';
import { createContext, ReactNode, useContext, useEffect } from 'react';

export const SessionContext = createContext<ThemeContextType>({
  theme: ThemeStatus.Dark,
});

const SessionProvider = ({ children }: { children: ReactNode }) => {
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

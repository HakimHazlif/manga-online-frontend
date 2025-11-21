'use client';

import { useSession } from '@/context/SessionProvider.context';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { updateUserData } from '@/services/user.action';
import {
  authStatus,
  isLoggedIn,
  themeToggleByGuest,
} from '@/store/slices/user.slice';
import { ThemeStatus } from '@/types/user.enum';
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';
import Spinner from '../loading/Spinner';
import { ReactElement, useEffect, useState } from 'react';
import { IconType } from 'react-icons';

const ThemeToggle = () => {
  const [themeIcon, setThemeIcon] = useState<ReactElement<IconType>>(
    <MdOutlineDarkMode
      size={24}
      className="text-white"
      data-testid="dark-mode-icon"
    />,
  );
  const theme = useSession();
  const dispatch = useAppDispatch();
  const status = useAppSelector(authStatus);
  const isLogged = useAppSelector(isLoggedIn);

  const otherTheme =
    theme === ThemeStatus.Dark ? ThemeStatus.Light : ThemeStatus.Dark;

  const handleClick = () => {
    if (isLogged)
      dispatch(
        updateUserData({
          theme: otherTheme,
        }),
      );
    else dispatch(themeToggleByGuest(otherTheme));
  };

  useEffect(() => {
    if (theme === ThemeStatus.Dark) {
      setThemeIcon(
        <MdOutlineDarkMode
          size={24}
          className="text-white"
          data-testid="dark-mode-icon"
        />,
      );
    } else {
      setThemeIcon(
        <MdOutlineLightMode
          size={24}
          className="text-black"
          data-testid="light-mode-icon"
        />,
      );
    }
  }, [theme]);

  return (
    <button
      onClick={handleClick}
      className="p-1.5 hover:bg-surface-1/50 rounded-md duration-300 transition-colors cursor-pointer"
      data-testid="theme-toggle"
    >
      {/* must sperate the loading of auth operation from update operation */}
      {status === 'loading' ? <Spinner size={22} /> : themeIcon}
    </button>
  );
};

export default ThemeToggle;

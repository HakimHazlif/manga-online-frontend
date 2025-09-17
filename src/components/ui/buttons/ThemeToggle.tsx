'use client';

import { useTheme } from '@/context/ThemeProvider';
import { useAppDispatch, useAppSelector } from '@/hooks/stateHooks';
import { updateUserData } from '@/services/user.action';
import {
  authStatus,
  isLoggedIn,
  themeToggleByGuest,
} from '@/store/slices/user.slice';
import { ThemeStatus } from '@/types/user.enum';
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';
import Spinner from '../Spinner';

const ThemeToggle = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const status = useAppSelector(authStatus);
  const isLogged = useAppSelector(isLoggedIn);

  const newTheme =
    theme === ThemeStatus.Dark ? ThemeStatus.Light : ThemeStatus.Dark;

  const handleClick = () => {
    if (isLogged)
      dispatch(
        updateUserData({
          theme: newTheme,
        }),
      );
    else dispatch(themeToggleByGuest(newTheme));
  };

  const content =
    theme === ThemeStatus.Dark ? (
      <MdOutlineDarkMode
        size={24}
        className="text-white"
        data-testid="dark-mode-icon"
      />
    ) : (
      <MdOutlineLightMode
        size={24}
        className="text-black"
        data-testid="light-mode-icon"
      />
    );

  return (
    <button
      onClick={handleClick}
      className="p-1.5 hover:bg-amber-100 dark:hover:bg-slate-800 rounded-md duration-300 transition-colors cursor-pointer"
      data-testid="theme-toggle"
    >
      {status === 'loading' ? <Spinner size={24} /> : content}
    </button>
  );
};

export default ThemeToggle;

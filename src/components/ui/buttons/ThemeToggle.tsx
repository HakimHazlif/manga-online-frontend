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
import { ReactNode } from 'react';

const ThemeToggle = ({
  children,
  className = 'h-9 w-9 flex justify-center items-center dark:hover:bg-surface-1/50 hover:bg-surface-1 rounded-md duration-300 transition-colors cursor-pointer',
}: {
  children: ReactNode;
  className?: string;
}) => {
  const theme = useSession();
  const dispatch = useAppDispatch();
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

  return (
    <button
      onClick={handleClick}
      className={className}
      data-testid="theme-toggle"
    >
      {children}
    </button>
  );
};

const Compact = () => {
  const theme = useSession();
  const status = useAppSelector(authStatus);

  return (
    <ThemeToggle>
      {status === 'loading' ? (
        <Spinner size={22} />
      ) : theme === ThemeStatus.Dark ? (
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
      )}
    </ThemeToggle>
  );
};

const Labeled = () => {
  const theme = useSession();
  const status = useAppSelector(authStatus);

  return (
    <ThemeToggle
      className={`${theme === ThemeStatus.Dark ? 'bg-zinc-800' : 'bg-zinc-200'} h-8 w-24 rounded-full relative cursor-pointer`}
    >
      <div
        className={`h-7 w-7 relative z-10 rounded-full  transform transition-all duration-500 ease-in ${theme === ThemeStatus.Dark ? '-translate-x-0.5 bg-zinc-200' : '-translate-x-16.5 bg-zinc-900'} flex justify-center items-center `}
      >
        {status === 'loading' && <Spinner size={20} />}
      </div>
      <p
        className={`inline absolute z-0 top-1/2 -translate-y-1/2 opacity-0 -translate-20 transition-all duration-700 ease-out ${theme === ThemeStatus.Dark ? 'opacity-100 translate-0 text-white' : 'opacity-100 translate-7 text-zinc-800'}`}
      >
        {theme === ThemeStatus.Dark ? 'ليلي' : 'نهاري'}
      </p>
    </ThemeToggle>
  );
};

const Labeled2 = () => {
  const theme = useSession();
  const status = useAppSelector(authStatus);

  return (
    <ThemeToggle
      className={`${theme === ThemeStatus.Dark ? 'bg-primary-500' : 'bg-gray-400'} h-7 w-12 rounded-full relative cursor-pointer`}
    >
      <div
        className={`h-6 w-6 relative z-10 rounded-full  transform transition-all duration-200 ease-in ${theme === ThemeStatus.Dark ? '-translate-x-0.5 ' : '-translate-x-5.5'} bg-zinc-200 flex justify-center items-center `}
      >
        {status === 'loading' && <Spinner size={20} />}
      </div>
      {/* <p
        className={`inline absolute z-0 top-1/2 -translate-y-1/2 opacity-0 -translate-20 transition-all duration-700 ease-out text-zinc-200 ${theme === ThemeStatus.Dark ? 'opacity-100 translate-0' : 'opacity-100 translate-7'}`}
      >
        {theme === ThemeStatus.Dark ? 'ليلي' : 'نهاري'}
      </p> */}
    </ThemeToggle>
  );
};

Compact.dispalyName = 'Compact';
Labeled.dispalyName = 'Labeled';
Labeled2.dispalyName = 'Labeled2';

ThemeToggle.Compact = Compact;
ThemeToggle.Labeled = Labeled;
ThemeToggle.Labeled2 = Labeled2;

export default ThemeToggle;

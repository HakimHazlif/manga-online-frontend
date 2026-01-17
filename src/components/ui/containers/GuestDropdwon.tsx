'use client';

import { RefObject } from 'react';
import AuthButtons from '../buttons/AuthButtons';
import Surface from './Surface';
import ProfileBadgeDropdwon from '@/components/features/profile/ProfileBadgeDropdwon';
import { useRouter } from 'next/navigation';
import ThemeToggle from '../buttons/ThemeToggle';
import { useSession } from '@/context/SessionProvider.context';
import { ThemeStatus } from '@/types/user.enum';

const GuestDropdwon = ({
  dropdownRef,
  onClose,
}: {
  dropdownRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
}) => {
  const router = useRouter();
  const theme = useSession();

  return (
    <div className="absolute top-full left-0 z-[1000]" ref={dropdownRef}>
      <Surface width="w-60" background="bg-surface-2" padding="px-4 py-5">
        <button
          onClick={() => {
            router.push('/login');
            onClose();
          }}
          className="flex items-center justify-center w-full cursor-pointer hover:bg-surface-hover duration-300 transition-colors rounded-md py-2"
        >
          <ProfileBadgeDropdwon />
        </button>

        <hr className="border-color-6 my-3" />

        <div className="flex items-center justify-between">
          <span>الوضع الليلي</span>

          <ThemeToggle.Labeled2 />
        </div>

        <hr className="border-color-6 my-3" />

        <AuthButtons onClose={onClose} isVertical />
      </Surface>
    </div>
  );
};

export default GuestDropdwon;

'use client';

import '@/lib/prototypes';
import { useAppSelector } from '@/hooks/globalState.hook';
import Surface from '../containers/Surface';
import { user } from '@/store/slices/user.slice';
import { LuLibraryBig } from 'react-icons/lu';
import { MdOutlineLocalLibrary } from 'react-icons/md';
import { IoSettingsOutline } from 'react-icons/io5';
import { RefObject, useRef } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import LogoutButton from '../buttons/LogoutButton';
import { navigations } from '@/constants/elements';
import { NavigationDropdownOption } from '@/types/general';
import NavListOfDropdown from '@/components/layout/header/NavListOfDropdown';
import ProfileBadgeDropdwon from '@/components/features/profile/ProfileBadgeDropdwon';

const ProfileDropdown = ({
  buttonRef,
  onClose,
}: {
  buttonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}) => {
  const { username, email } = useAppSelector(user);
  const dorpdownRef = useRef<HTMLDivElement | null>(null);

  const dropdownOptions: NavigationDropdownOption[] = [
    {
      id: 'p1',
      label: 'مكتبتي',
      link: '/my-library',
      Icon: LuLibraryBig,
      iconSize: 18,
    },
    {
      id: 'p2',
      label: 'قراءاتي',
      link: '/my-readings',
      Icon: MdOutlineLocalLibrary,
      iconSize: 18,
    },
    {
      id: 'p3',
      label: 'الإعدادات',
      link: `/u/${username.slugify()}/settings/profile`,
      Icon: IoSettingsOutline,
      iconSize: 18,
    },
  ];

  useClickOutside([dorpdownRef, buttonRef], onClose);

  return (
    <div className="absolute top-full left-0 z-[1000]" ref={dorpdownRef}>
      <Surface width="" background="bg-surface-2" padding="px-4 py-5">
        <ProfileBadgeDropdwon />

        <hr className="border-color-6 my-3" />

        <NavListOfDropdown navigationList={dropdownOptions} onClose={onClose} />

        <hr className="border-color-6 my-3 base:hidden" />

        <NavListOfDropdown
          navClassName="base:hidden"
          navigationList={navigations}
          onClose={onClose}
        />

        <hr className="border-color-6 my-3" />

        <LogoutButton />
      </Surface>
    </div>
  );
};

export default ProfileDropdown;

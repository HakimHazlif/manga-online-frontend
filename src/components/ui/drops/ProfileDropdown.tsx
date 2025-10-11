'use client';

import '@/lib/prototypes';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import Surface from '../containers/Surface';
import Heading from '../headings/Heading';
import Avatar from '../images/Avatar';
import { authStatus, user } from '@/store/slices/user.slice';
import FlexContainer from '../containers/FlexContainer';
import { IconType } from 'react-icons';
import { LuLibraryBig } from 'react-icons/lu';
import { MdOutlineLocalLibrary } from 'react-icons/md';
import { IoSettingsOutline } from 'react-icons/io5';
import { useRouter } from 'next/navigation';
import { RefObject, useRef } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import SolidButton from '../buttons/SolidButton';
import { logout } from '@/services/auth.action';
import Spinner from '../loading/Spinner';

type ProfileDropdownOption = {
  label: string;
  link: string;
  icon: IconType;
};

const ProfileDropdown = ({
  buttonRef,
  onClose,
}: {
  buttonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { username, email } = useAppSelector(user);
  const status = useAppSelector(authStatus);
  const dorpdownRef = useRef<HTMLDivElement | null>(null);

  const dropdownOptions: ProfileDropdownOption[] = [
    {
      label: 'مكتبتي',
      link: '/my-library',
      icon: LuLibraryBig,
    },
    {
      label: 'قراءاتي',
      link: '/my-readings',
      icon: MdOutlineLocalLibrary,
    },
    {
      label: 'الإعدادات',
      link: `/u/${username.slugify()}/settings/profile`,
      icon: IoSettingsOutline,
    },
  ];

  useClickOutside([dorpdownRef, buttonRef], onClose);

  return (
    <div className="absolute top-full left-0 z-20" ref={dorpdownRef}>
      <Surface width="" background="bg-surface-2" padding="px-2">
        <FlexContainer
          gap="gap-3"
          direction="flex-row-reverse"
          jusifyContent="justify-start"
          className="py-5 px-8"
        >
          <Avatar size="w-[3rem] h-[3rem]" />
          <div className="text-end">
            <Heading.ThirdLevel
              color="text-color-1"
              fontSize="text-lg"
              fontWidth="font-bold"
            >
              {username}
            </Heading.ThirdLevel>
            <Heading.FourthLevel color="text-color-3" fontSize="text-base">
              {email}
            </Heading.FourthLevel>
          </div>
        </FlexContainer>

        <hr className="border-color-6" />

        <div className="py-5">
          {dropdownOptions.map((option) => (
            <nav
              className="py-2 px-5 rounded-md hover:bg-surface-hover transition-colors duration-300 cursor-pointer"
              key={option.label}
              onClick={() => {
                router.push(option.link);
                onClose();
              }}
            >
              <FlexContainer jusifyContent="justify-start" gap="gap-3">
                <option.icon />
                <span>{option.label}</span>
              </FlexContainer>
            </nav>
          ))}
        </div>

        <hr className="border-color-6" />

        <div className="py-5">
          <SolidButton
            onClick={() => dispatch(logout())}
            className="w-full flex justify-center"
          >
            {status === 'loading' ? <Spinner /> : 'تسجيل الخروج'}
          </SolidButton>
        </div>
      </Surface>
    </div>
  );
};

export default ProfileDropdown;

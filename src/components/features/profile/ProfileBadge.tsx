'use client';

import ProfileDropdown from '@/components/ui/drops/ProfileDropdown';
import Avatar from '@/components/ui/images/Avatar';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useRef, useState } from 'react';

const ProfileBadge = () => {
  const [isDropdown, setIsDropdown] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  function handleClose() {
    setIsDropdown(false);
  }

  useClickOutside([buttonRef], handleClose);

  return (
    <div className="relative">
      <button
        className="flex flex-row-reverse items-center gap-2 group cursor-pointer ml-5 mr-10"
        ref={buttonRef}
        onClick={() => setIsDropdown((prev) => !prev)}
      >
        <Avatar />
        {/* <span className="max-sm:hidden group-hover:text-primary-500 duration-150 transition-colors text-nowrap text-color-1 font-bold text-xl">
        {username}
        </span> */}
      </button>
      {isDropdown && <ProfileDropdown />}
    </div>
  );
};

export default ProfileBadge;

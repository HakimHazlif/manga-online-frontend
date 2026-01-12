'use client';

import ProfileDropdown from '@/components/ui/drops/ProfileDropdown';
import Avatar from '@/components/ui/images/Avatar';
import { useRef, useState } from 'react';

const ProfileBadge = () => {
  const [isDropdown, setIsDropdown] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  function handleClose() {
    setIsDropdown(false);
  }

  return (
    <div className="relative ">
      <button
        className="flex flex-row-reverse items-center gap-2 group cursor-pointer mx-3 mt-0.5"
        ref={buttonRef}
        onClick={() => {
          setIsDropdown((prev) => !prev);
        }}
      >
        <Avatar.UserAvatar />
      </button>
      {isDropdown && (
        <ProfileDropdown buttonRef={buttonRef} onClose={handleClose} />
      )}
    </div>
  );
};

export default ProfileBadge;

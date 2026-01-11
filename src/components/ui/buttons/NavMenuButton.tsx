'use client';

import UnloggedDropdown from '@/components/layout/header/UnloggedDropdown';
import { useClickOutside } from '@/hooks/useClickOutside';
import { Fragment, useRef, useState } from 'react';
import { IoMenu } from 'react-icons/io5';
import { LuMenu } from 'react-icons/lu';

const NavMenuButton = () => {
  const [openDropdown, setOpenDropdown] = useState<boolean>(false);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  function handleCloseDropdown() {
    setOpenDropdown(false);
  }

  useClickOutside([buttonRef, dropdownRef], handleCloseDropdown);

  return (
    <div className="relative">
      <button
        className="min-[59.375rem]:hidden p-1.5 cursor-pointer"
        onClick={() => setOpenDropdown((prev) => !prev)}
        ref={buttonRef}
      >
        <LuMenu size={24} />
      </button>

      {openDropdown && (
        <UnloggedDropdown
          dropdownRef={dropdownRef}
          onClose={handleCloseDropdown}
        />
      )}
    </div>
  );
};

export default NavMenuButton;

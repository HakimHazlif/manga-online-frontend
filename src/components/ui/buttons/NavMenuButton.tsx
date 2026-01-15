'use client';

import UnloggedDropdown from '@/components/layout/header/UnloggedDropdown';
import { useDropdown } from '@/hooks/useDropdown';
import { LuMenu } from 'react-icons/lu';

const NavMenuButton = () => {
  const { isOpen, buttonRef, dropdownRef, onClose, onToggle } = useDropdown();

  return (
    <div className="relative">
      <button
        className="base:hidden p-1.5 cursor-pointer"
        onClick={onToggle}
        ref={buttonRef}
      >
        <LuMenu size={24} />
      </button>

      {isOpen && (
        <UnloggedDropdown dropdownRef={dropdownRef} onClose={onClose} />
      )}
    </div>
  );
};

export default NavMenuButton;

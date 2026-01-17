'use client';

import UnloggedDropdown from '@/components/layout/header/UnloggedDropdown';
import { useDropdown } from '@/hooks/useDropdown';
import { LuMenu } from 'react-icons/lu';
import HeaderIconButton from './HeaderIconButton';

const NavMenuButton = () => {
  const { isOpen, buttonRef, dropdownRef, onClose, onToggle } = useDropdown();

  return (
    <div className="relative">
      <HeaderIconButton onClick={onToggle} ref={buttonRef}>
        <LuMenu size={24} />
      </HeaderIconButton>

      {isOpen && (
        <UnloggedDropdown dropdownRef={dropdownRef} onClose={onClose} />
      )}
    </div>
  );
};

export default NavMenuButton;

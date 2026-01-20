import Surface from '@/components/ui/containers/Surface';
import { RefObject } from 'react';
import { navigations } from '@/constants/elements';
import NavListOfDropdown from './NavListOfDropdown';

const MenuDropdown = ({
  dropdownRef,
  onClose,
}: {
  dropdownRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
}) => {
  return (
    <div className="absolute top-full right-0 z-[1000]" ref={dropdownRef}>
      <Surface width="" background="bg-surface-2" padding="px-4 py-5">
        <NavListOfDropdown navigationList={navigations} onClose={onClose} />
      </Surface>
    </div>
  );
};

export default MenuDropdown;

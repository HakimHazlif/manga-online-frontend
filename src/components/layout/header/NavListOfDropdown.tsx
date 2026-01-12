import { NavigationDropdownOption } from '@/types/general';
import Link from 'next/link';

const NavListOfDropdown = ({
  navigationList,
  onClose,
  navClassName = '',
}: {
  navigationList: NavigationDropdownOption[];
  onClose: () => void;
  navClassName?: string;
}) => {
  return (
    <nav className={navClassName}>
      <ul className="">
        {navigationList.map((option) => {
          const { label, link, Icon, iconSize } = option;

          return (
            <li
              className="py-2 px-5 rounded-md hover:bg-surface-hover transition-colors duration-300 cursor-pointer"
              key={label}
            >
              <Link
                href={link}
                className="flex justify-start items-center gap-3"
                onClick={onClose}
              >
                <Icon size={iconSize} />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavListOfDropdown;

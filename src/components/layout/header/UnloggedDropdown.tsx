import Surface from '@/components/ui/containers/Surface';
import { RefObject } from 'react';
import { navigations } from '@/constants/elements';
import Link from 'next/link';
import AuthButtons from '@/components/ui/buttons/AuthButtons';

const UnloggedDropdown = ({
  dropdownRef,
  onClose,
}: {
  dropdownRef: RefObject<HTMLDivElement | null>;
  onClose?: () => void;
}) => {
  return (
    <div className="absolute top-full left-0 z-[1000]" ref={dropdownRef}>
      <Surface width="" background="bg-surface-2" padding="sm:px-8 px-5 py-6">
        <nav className={`text-color-3 w-full`}>
          <ul className="space-y-5">
            {navigations.map((nav) => {
              const { Icon, iconSize, link, label, id } = nav;
              return (
                <li
                  key={id}
                  className="text-sm whitespace-nowrap w-full cursor-pointer duration-300 transition hover:text-color-1"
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

        <hr className="border-color-6 my-4" />

        <AuthButtons />
      </Surface>
    </div>
  );
};

export default UnloggedDropdown;

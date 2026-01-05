'use client';

import { useClickOutside } from '@/hooks/useClickOutside';
import { useRef, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import { IoSettingsOutline } from 'react-icons/io5';
import ViewModeToggle from './ViewModeToggle';

const ReaderSettingsButton = () => {
  const [settingsPopup, setSettingsPopup] = useState<boolean>(false);

  const settingsDropdownRef = useRef<HTMLDivElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);

  useClickOutside([settingsDropdownRef, settingsButtonRef], () =>
    setSettingsPopup(false),
  );
  return (
    <FlexContainer className="relative">
      <button
        className="cursor-pointer text-gray-300 hover:text-white duration-200 transition-colors"
        onClick={() => setSettingsPopup((prev) => !prev)}
        ref={settingsButtonRef}
      >
        <IoSettingsOutline size={28} />
      </button>

      {settingsPopup && (
        <div
          className="absolute top-10 left-0 bg-black/70 w-52 rounded-lg shadow-lg p-4"
          ref={settingsDropdownRef}
        >
          <dl>
            <dt className="text-sm text-gray-300 px-2 py-1">اتجاه القراءة</dt>
            <dd className="text-sm text-white px-2 py-1">
              <ViewModeToggle />
            </dd>
          </dl>
        </div>
      )}
    </FlexContainer>
  );
};

export default ReaderSettingsButton;

'use client';

import { useRef, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import ReaderSettingsMenu from '@/components/features/chapter/ReaderSettingsMenu';
import { IoSettingsOutline } from 'react-icons/io5';

const ReaderSettingsButton = () => {
  const [settingsPopup, setSettingsPopup] = useState<boolean>(false);

  const settingsButtonRef = useRef<HTMLButtonElement>(null);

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
        <ReaderSettingsMenu
          settingsButtonRef={settingsButtonRef}
          onClose={() => setSettingsPopup(false)}
        />
      )}
    </FlexContainer>
  );
};

export default ReaderSettingsButton;

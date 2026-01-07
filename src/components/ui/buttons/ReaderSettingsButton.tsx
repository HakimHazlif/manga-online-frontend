'use client';

import { useClickOutside } from '@/hooks/useClickOutside';
import { useRef, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import { IoSettingsOutline } from 'react-icons/io5';
import { useReader } from '@/context/ReaderProvider.context';
import { LuGalleryHorizontal, LuGalleryVertical } from 'react-icons/lu';
import ViewModeToggle from './ViewModeToggle';
import ThemeToggle from './ThemeToggle';

const ReaderSettingsButton = () => {
  const { readerState, dispatchReader } = useReader();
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
          className="absolute top-13 left-0 bg-black/90 w-52 rounded-lg shadow-lg p-4"
          ref={settingsDropdownRef}
        >
          <div>
            <div className="text-sm text-gray-300">
              <p className="mb-2 text-base">طريقة العرض</p>
              <button
                className="px-4 py-2 w-full bg-zinc-700/40 hover:bg-zinc-700/70 duration-200 transition-colors rounded-lg flex gap-2 items-center cursor-pointer text-[13px]"
                onClick={() => dispatchReader({ type: 'change-view-mode' })}
              >
                {readerState.viewMode === 'horizontal' ? (
                  <LuGalleryHorizontal size={22} />
                ) : (
                  <LuGalleryVertical size={22} />
                )}{' '}
                <span>
                  {readerState.viewMode === 'horizontal' ? 'أفقي' : 'عمودي'}
                </span>
              </button>
            </div>

            <hr className="border-white/20 my-4" />
            <div>
              <p className="text-sm text-gray-300 px-2 py-1">الوضع</p>
              <div className="text-sm text-white px-2 py-1 flex justify-center items-center">
                <ThemeToggle.Labeled />
              </div>
            </div>
          </div>
        </div>
      )}
    </FlexContainer>
  );
};

export default ReaderSettingsButton;

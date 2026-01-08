'use client';

import { useClickOutside } from '@/hooks/useClickOutside';
import { useRef, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import {
  IoArrowBackCircleOutline,
  IoArrowForwardCircleOutline,
  IoSettingsOutline,
} from 'react-icons/io5';
import { useReader } from '@/context/ReaderProvider.context';
import { LuGalleryHorizontal, LuGalleryVertical } from 'react-icons/lu';
import ThemeToggle from './ThemeToggle';
import { FaMinus, FaPlus } from 'react-icons/fa';
import { RiSubtractLine } from 'react-icons/ri';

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
          className="absolute top-13 left-0 bg-black/90 w-52 rounded-lg shadow-lg p-4 text-sm text-gray-300"
          ref={settingsDropdownRef}
        >
          <div>
            <p className="mb-2 text-base">طريقة العرض</p>
            <button
              className="px-4 py-2 w-full bg-zinc-700/40 hover:bg-zinc-700/70 duration-200 transition-colors rounded-lg flex gap-2 items-center justify-center cursor-pointer text-[13px]"
              onClick={() => dispatchReader({ type: 'toggle-view-mode' })}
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
            <p className="mb-2 text-base">اتجاه القراءة</p>
            <button
              className="p-2 w-full rounded bg-zinc-700/40 hover:bg-zinc-700/70 flex gap-2 items-center justify-center text-[13px] cursor-pointer"
              onClick={() => dispatchReader({ type: 'toggle-read-direction' })}
            >
              {readerState.readDirection === 'to-left' ? (
                <IoArrowBackCircleOutline size={26} />
              ) : (
                <IoArrowForwardCircleOutline size={26} />
              )}
              <span>
                {readerState.readDirection === 'to-left'
                  ? 'من اليمين إلى اليسار'
                  : 'من اليسار إلى اليمين'}
              </span>
            </button>
          </div>

          <hr className="border-white/20 my-4 max-[400px]:hidden" />

          <div className="max-[400px]:hidden">
            <p className="mb-2 text-base">حجم الصفحة</p>
            <div className="grid grid-cols-[2rem_1fr_2rem] gap-2">
              <button
                className="p-2 bg-zinc-700/40 hover:bg-zinc-700/70 rounded cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed text-[13px]"
                onClick={() => dispatchReader({ type: 'decrease-fit-size' })}
                disabled={readerState.fitSize <= 1}
              >
                <FaMinus size={10} />
              </button>
              <div className="p-2 w-full rounded bg-zinc-700/40 text-center text-[13px]">
                {readerState.fitSize}
              </div>
              <button
                className="p-2 bg-zinc-700/40 hover:bg-zinc-700/70 rounded cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed text-[13px]"
                onClick={() => dispatchReader({ type: 'increase-fit-size' })}
                disabled={readerState.fitSize >= 5}
              >
                <FaPlus size={10} />
              </button>
            </div>
          </div>

          <hr className="border-white/20 my-4" />

          <div>
            <p className="px-2 py-1">الوضع</p>
            <div className="flex justify-center items-center">
              <ThemeToggle.Labeled />
            </div>
          </div>
        </div>
      )}
    </FlexContainer>
  );
};

export default ReaderSettingsButton;

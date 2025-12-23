'use client';

import ArrowButton from '@/components/ui/buttons/ArrowButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useReader } from '@/context/ReaderProvider.context';
import { useAllMangaChapters } from '@/hooks/chapter/useAllMangaChapters.hook';
import { Chapter } from '@/types/chapter';
import { useParams, useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoMdArrowDropdown,
} from 'react-icons/io';

const PageNavigationButtons = () => {
  const router = useRouter();
  const { chapters } = useAllMangaChapters();
  const { goToNextPage, goToPreviousPage, readerState } = useReader();
  const { pages, pageSlugs, isFirstPage, isLastPage } = readerState;
  const { nextSlug, prevSlug } = pageSlugs;

  const [isSelectorOpen, setIsSelectorOpen] = useState<boolean>(false);

  const popupRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  function handleCloseSelector() {
    setIsSelectorOpen(false);
  }

  return (
    <FlexContainer>
      {/* {!(isLastPage && !nextSlug) && (
        <ArrowButton handleClick={goToNextPage} padding="p-2">
          <IoIosArrowForward className="text-color-2" size={20} />
        </ArrowButton>
      )} */}

      <div>
        <div className="relative z-[1000]">
          <label className="hidden text-base font-medium mb-2">
            اختر الفصل
          </label>
          <button
            ref={buttonRef}
            className="text-white bg-black/60 w-20 px-2 py-2 rounded-md font-medium flex items-center justify-between gap-3 cursor-pointer text-nowrap"
            onClick={(e) => {
              e.stopPropagation();
              setIsSelectorOpen((prev) => !prev);
            }}
          >
            <span>{readerState.currentPage?.slug}</span>
            <IoMdArrowDropdown />
          </button>

          {isSelectorOpen && chapters?.length && (
            <div ref={popupRef}>
              <ul className="absolute z-[1000] top-full left-1/2 -translate-x-1/2 mt-2 bg-black/80 shadow-lg rounded-lg w-20 overflow-y-auto scrollbar-custom max-h-[300px]">
                {chapters?.map((chapter: Chapter) => (
                  <li
                    key={chapter?.id}
                    className="px-4 py-2 hover:bg-surface-hover cursor-pointer text-white"
                    onClick={() => {
                      router.push(`../${chapter?.slug}/1`);
                      handleCloseSelector();
                    }}
                  >
                    {chapter?.slug}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* {!(isFirstPage && !prevSlug) && (
        <ArrowButton handleClick={goToPreviousPage} padding="p-2">
          <IoIosArrowBack className="text-color-2" size={20} />
        </ArrowButton>
      )} */}
    </FlexContainer>
  );
};

export default PageNavigationButtons;

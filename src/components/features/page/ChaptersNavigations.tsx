'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useAllMangaChapters } from '@/hooks/chapter/useAllMangaChapters.hook';
import { Chapter } from '@/types/chapter';
import { useRef, useState } from 'react';
import { IoMdArrowDropdown } from 'react-icons/io';
import ChapterListItem from '../chapter/ChapterListItem';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useParams } from 'next/navigation';

const ChaptersNavigations = () => {
  const chapterSlug = useParams().chapterSlug;
  const { chapters } = useAllMangaChapters();

  const [isSelectorOpen, setIsSelectorOpen] = useState<boolean>(false);

  const popupRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  function handleCloseSelector() {
    setIsSelectorOpen(false);
  }

  useClickOutside([popupRef, buttonRef], handleCloseSelector);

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
            className="text-white bg-black/70 w-20 px-2 py-2 rounded-md font-medium flex items-center justify-between gap-3 cursor-pointer text-nowrap hover:bg-stone-900/50 duration-200 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setIsSelectorOpen((prev) => !prev);
            }}
          >
            <span>{chapterSlug}</span>
            <IoMdArrowDropdown
              className={
                isSelectorOpen
                  ? 'rotate-180 transform transition-transform duration-200'
                  : 'rotate-0 transform transition-transform duration-200'
              }
            />
          </button>

          {isSelectorOpen && chapters?.length && (
            <div ref={popupRef}>
              <ul className="absolute z-[1000] top-full left-1/2 -translate-x-1/2 mt-2 bg-black/90 shadow-lg rounded-lg w-20 overflow-y-auto scrollbar-custom-1 max-h-[300px]">
                {chapters?.map((chapter: Chapter) => (
                  <ChapterListItem
                    key={chapter?.id}
                    isCurrentSlug={chapter.slug === chapterSlug}
                    chapter={chapter}
                    handleCloseSelector={handleCloseSelector}
                  />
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

export default ChaptersNavigations;

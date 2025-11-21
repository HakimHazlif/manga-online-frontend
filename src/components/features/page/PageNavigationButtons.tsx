'use client';

import ArrowButton from '@/components/ui/buttons/ArrowButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useReader } from '@/context/ReaderProvider.context';
import { useParams, useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoMdArrowDropdown,
} from 'react-icons/io';

const PageNavigationButtons = ({
  prevSlug,
  nextSlug,
}: {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
}) => {
  const router = useRouter();
  const { getCurrentPage, pages } = useReader();
  const pageNumber = Number(useParams().pageNumber);
  const page = getCurrentPage(pageNumber);

  const [isSelectorOpen, setIsSelectorOpen] = useState<boolean>(false);

  const popupRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const isFirstPage = pages.findIndex((el) => el.slug === pageNumber) === 0;
  const isLastPage =
    pages.findIndex((el) => el.slug === pageNumber) === pages.length - 1;

  function handleCloseSelector() {
    setIsSelectorOpen(false);
  }

  function goToPreviousPage() {
    if (isFirstPage) {
      if (prevSlug) router.push(`../${prevSlug}/1`);
      return;
    }

    if (!page?.slug) return;

    router.push(`./${page?.slug - 1}`);
  }

  function goToNextPage() {
    if (isLastPage) {
      if (nextSlug) router.push(`../${nextSlug}/1`);
      return;
    }

    if (!page?.slug) return;

    router.push(`./${page?.slug + 1}`);
  }

  return (
    <FlexContainer>
      {!(isLastPage && !nextSlug) && (
        <ArrowButton handleClick={goToNextPage} padding="p-2">
          <IoIosArrowForward className="text-color-2" size={20} />
        </ArrowButton>
      )}

      <div>
        <label className="hidden text-base font-medium mb-2">اختر الصفحة</label>

        <div className="relative">
          <button
            ref={buttonRef}
            className="text-white bg-surface-3 w-full px-2 py-2 rounded-md font-medium flex items-center justify-between gap-3 cursor-pointer text-nowrap"
            onClick={(e) => {
              e.stopPropagation();
              setIsSelectorOpen((prev) => !prev);
            }}
          >
            <span>{page?.slug}</span>
            <IoMdArrowDropdown />
          </button>

          {isSelectorOpen && (
            <div ref={popupRef}>
              <ul className="absolute w-full z-[1000] top-full right-0 mt-2 bg-surface-3 shadow-lg rounded-lg min-w-12 overflow-auto scrollbar-custom max-h-[300px]">
                {pages.map((page) => (
                  <li
                    key={page?.id}
                    className="px-4 py-2 hover:bg-surface-hover cursor-pointer text-white"
                    onClick={() => {
                      router.push(`./${page?.slug}`);
                      handleCloseSelector();
                    }}
                  >
                    {page?.slug}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {!(isFirstPage && !prevSlug) && (
        <ArrowButton handleClick={goToPreviousPage} padding="p-2">
          <IoIosArrowBack className="text-color-2" size={20} />
        </ArrowButton>
      )}
    </FlexContainer>
  );
};

export default PageNavigationButtons;

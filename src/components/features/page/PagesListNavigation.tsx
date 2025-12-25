'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useReader } from '@/context/ReaderProvider.context';
import PageListItem from './PageListItem';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
  MdOutlineArrowBackIos,
  MdOutlineArrowForwardIos,
} from 'react-icons/md';
import Link from 'next/link';

const PagesListNavigation = () => {
  const {
    readerState,
    dispatchToggles,
    readerToggles,
    goToNextPage,
    goToPreviousPage,
  } = useReader();
  const { showFooter } = readerToggles;
  const { pages, currentPage, pageSlugs, isFirstPage, isLastPage } =
    readerState;
  const { nextSlug, prevSlug } = pageSlugs;

  // const containerRef = useRef<HTMLUListElement | null>(null);
  // const currentRef = useRef<HTMLLIElement | null>(null);

  // if (!currentPage) return notFound();
  const containerRef = useRef<HTMLUListElement | null>(null);

  const [showLeftFade, setShowLeftFade] = useState(true);
  const [showRightFade, setShowRightFade] = useState(true);

  const navigatorStyle =
    'relative z-10 duration-300 transition-colors text-gray-400 hover:text-white mb-6 cursor-pointer';

  const updateScrollState = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const isAtRight = container.scrollLeft >= 0;
    const isAtLeft =
      Math.abs(container.scrollLeft) + container.offsetWidth + 1 >=
      container.scrollWidth;

    setShowLeftFade(!isAtLeft);
    setShowRightFade(!isAtRight);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    console.log('attach scroll listener');
    updateScrollState();

    container.addEventListener('scroll', updateScrollState);

    return () => container.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState, showFooter]);

  return (
    <FlexContainer
      className={`w-full transition-[height,background-color] duration-400 ease-out ${showFooter ? 'h-32 bg-black/60' : 'h-8'} fixed bottom-0 z-[500] top-masking`}
      onMouseEnter={() => dispatchToggles({ type: 'open-footer' })}
      onMouseLeave={() => dispatchToggles({ type: 'close-footer' })}
    >
      {showFooter && (
        <FlexContainer
          className={`relative -bottom-6 w-1/2 transition-opacity duration-200 delay-100 ${showFooter ? 'opacity-100' : 'opacity-0'}`}
          gap="gap-2"
        >
          {prevSlug && (
            <Link
              href={`../${prevSlug}/1`}
              className={navigatorStyle + ' ml-5'}
              title="الفصل السابق"
            >
              <MdKeyboardDoubleArrowRight size={50} />
            </Link>
          )}

          <button
            onClick={() => goToPreviousPage()}
            className={
              navigatorStyle +
              `${!prevSlug && !isFirstPage ? ' invisible' : ''}`
            }
            disabled={!prevSlug && !isFirstPage}
            title="الصفحة السابقة"
          >
            <MdOutlineArrowForwardIos size={32} />
          </button>

          <ul
            className={`grid gap-2 grid-flow-col overflow-x-auto scrollbar-custom-1 scroll-smooth w-full mask-shadow px-2 ${
              showLeftFade && showRightFade
                ? 'edge-masking'
                : showLeftFade
                  ? 'left-masking'
                  : showRightFade
                    ? 'right-masking'
                    : ''
            }`}
            ref={containerRef}
          >
            {pages.map((p) => (
              <PageListItem
                key={p.id}
                page={p}
                isCurrentPage={p.slug === currentPage?.slug}
              />
            ))}
          </ul>

          <button
            onClick={() => goToNextPage()}
            className={
              navigatorStyle + `${!nextSlug && !isLastPage ? ' invisible' : ''}`
            }
            disabled={!nextSlug && !isLastPage}
            title="الصفحة التالية"
          >
            <MdOutlineArrowBackIos size={32} />
          </button>

          {nextSlug && (
            <Link
              href={`../${nextSlug}/1`}
              className={navigatorStyle + ' mr-5'}
              title="الفصل التالي"
            >
              <MdKeyboardDoubleArrowLeft size={50} />
            </Link>
          )}
        </FlexContainer>
      )}
    </FlexContainer>
  );
};

export default PagesListNavigation;

'use client';

import { useReader } from '@/context/ReaderProvider.context';
import PagesGrid from '../page/PagesGrid';
import { Chapter, PageTypes } from '@/types/chapter';
import PageReader from '../page/PageReader';
import { useEffect } from 'react';
import { useParams } from 'next/navigation';

const ChapterReader = ({ chapter }: { chapter: Chapter }) => {
  const pageNumber = Number(useParams().pageNumber);
  const { readerState, dispatchReader, dispatchToggles } = useReader();
  const pages = chapter?.pages as PageTypes[];
  const { prevSlug, nextSlug } = chapter;

  useEffect(() => {
    dispatchReader({
      type: 'assign-pages',
      payload: {
        pages,
        pageNumber,
        prevSlug,
        nextSlug,
      },
    });
  }, [pageNumber, dispatchReader, nextSlug, prevSlug, pages]);

  return (
    <section className="py-5 relative dark:bg-black bg-background">
      {readerState.viewMode === 'vertical' ? <PagesGrid /> : <PageReader />}

      <button
        className="absolute inset-0 z-[70]"
        onClick={() => dispatchToggles({ type: 'toggle-both' })}
      ></button>
    </section>
  );
};

export default ChapterReader;

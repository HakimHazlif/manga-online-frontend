'use client';

import { useReader } from '@/context/ReaderProvider.context';
import PagesGrid from '../page/PagesGrid';
import { Chapter, PageTypes } from '@/types/chapter';
import PageReader from '../page/PageReader';
import { useEffect } from 'react';
import { useParams } from 'next/navigation';

const ChapterReader = ({ chapter }: { chapter: Chapter }) => {
  const pageNumber = Number(useParams().pageNumber);
  const {
    viewMode,
    setPages,
    setPageSlugs,
    setCurrentPage,
    setIsFirstPage,
    setIsLastPage,
  } = useReader();
  const { prevSlug, nextSlug } = chapter;
  const pages = chapter?.pages as PageTypes[];

  useEffect(() => {
    setPageSlugs({
      prevSlug,
      nextSlug,
    });
    setPages(pages || []);
  }, [pages, setPages, prevSlug, nextSlug, setPageSlugs]);

  useEffect(() => {
    setIsFirstPage(pages.findIndex((el) => el.slug === pageNumber) === 0);
    setIsLastPage(
      pages.findIndex((el) => el.slug === pageNumber) === pages.length - 1,
    );

    setCurrentPage(pages.find((p) => p.slug === pageNumber));
  }, [pageNumber, pages, setCurrentPage, setIsFirstPage, setIsLastPage]);

  return (
    <section>
      {viewMode === 'vertical' ? <PagesGrid /> : <PageReader />}
    </section>
  );
};

export default ChapterReader;

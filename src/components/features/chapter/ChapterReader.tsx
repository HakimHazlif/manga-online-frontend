'use client';

import { useReader } from '@/context/ReaderProvider.context';
import PagesGrid from '../page/PagesGrid';
import { PageTypes } from '@/types/chapter';
import PageReader from '../page/PageReader';
import { useEffect } from 'react';

const ChapterReader = ({ pages }: { pages: PageTypes[] }) => {
  const { viewMode, setPages } = useReader();

  useEffect(() => {
    setPages(pages);
  }, [pages, setPages]);

  return (
    <section>
      {viewMode === 'vertical' ? <PagesGrid pages={pages} /> : <PageReader />}
    </section>
  );
};

export default ChapterReader;

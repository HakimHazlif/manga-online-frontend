'use client';

import PageImage from './PageImage';
import { notFound, useParams } from 'next/navigation';
import { useReader } from '@/context/ReaderProvider.context';
import PagesListScroll from './PagesListScroll';

const PageReader = () => {
  const { currentPage } = useReader();

  if (!currentPage) return notFound();

  return (
    <div className="relative">
      <PageImage page={currentPage} />
      <PagesListScroll />
    </div>
  );
};

export default PageReader;

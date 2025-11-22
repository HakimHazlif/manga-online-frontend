'use client';

import PageImage from './PageImage';
import { notFound, useParams } from 'next/navigation';
import { useReader } from '@/context/ReaderProvider.context';
import PagesListScroll from './PagesListScroll';

const PageReader = () => {
  const { getCurrentPage } = useReader();
  const { pageNumber } = useParams();

  const page = getCurrentPage(Number(pageNumber));

  if (!page) return notFound();

  return (
    <div className="relative">
      <PageImage page={page} />
      <PagesListScroll />
    </div>
  );
};

export default PageReader;

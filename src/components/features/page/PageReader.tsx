'use client';

import PageImage from './PageImage';
import { useReader } from '@/context/ReaderProvider.context';
import PagesListScroll from './PagesListScroll';

const PageReader = () => {
  const { currentPage } = useReader();

  if (!currentPage) return null;

  return (
    <div className="relative">
      <PageImage page={currentPage} />
      <PagesListScroll />
    </div>
  );
};

export default PageReader;

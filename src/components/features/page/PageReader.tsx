'use client';

import PageImage from './PageImage';
import { useReader } from '@/context/ReaderProvider.context';

const PageReader = () => {
  const { readerState } = useReader();

  if (!readerState.currentPage) return null;

  return (
    <div className="relative">
      <PageImage page={readerState.currentPage} />
    </div>
  );
};

export default PageReader;

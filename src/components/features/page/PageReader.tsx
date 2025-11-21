'use client';

import PageImage from './PageImage';
import { notFound, useParams } from 'next/navigation';
import { useReader } from '@/context/ReaderProvider.context';

const PageReader = () => {
  const { getCurrentPage } = useReader();
  const page = getCurrentPage(Number(useParams().pageNumber));

  if (!page) return notFound();

  return <PageImage page={page} />;
};

export default PageReader;

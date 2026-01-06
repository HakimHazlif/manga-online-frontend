'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useReader } from '@/context/ReaderProvider.context';
import { getChapterPageImageURLFormat } from '@/lib/helper';
import { PageTypes } from '@/types/chapter';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import HorizontalPagesNavigation from './HorizontalPagesNavigation';

const PageImage = ({
  page,
  // pageRef = undefined,
}: {
  page: PageTypes;
  // pageRef?: (el: HTMLDivElement | null) => void;
}) => {
  const [imageError, setImageError] = useState<boolean>(false);
  const { readerState } = useReader();
  const { viewMode, currentPage } = readerState;
  const { slug, chapterSlug } = useParams();

  const pageRef = useRef<HTMLDivElement>(null);

  const { image, slug: pageSlug } = page;

  const chapterPageImageUrl = getChapterPageImageURLFormat(
    slug as string,
    chapterSlug as string,
    image,
  );

  useEffect(() => {
    if (viewMode === 'horizontal') return;

    if (currentPage?.slug === pageSlug) {
      pageRef.current?.scrollIntoView({
        behavior: 'instant',
        block: 'start',
      });
    }
  }, [pageSlug, currentPage?.slug, viewMode]);

  if (imageError) return null;

  return (
    <FlexContainer
      direction="flex-col"
      className="relative w-full"
      data-page={pageSlug}
      ref={pageRef}
    >
      <img
        src={chapterPageImageUrl}
        alt={`${slug}: ${pageSlug}`}
        className="h-auto max-w-[90%] block m-auto z-50"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          setImageError(true);
        }}
      />
      {readerState.viewMode === 'horizontal' && <HorizontalPagesNavigation />}

      {/* <ImageAura imageUrl={chapterPageImageUrl} /> */}
    </FlexContainer>
  );
};

export default PageImage;

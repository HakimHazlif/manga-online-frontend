'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import ImageAura from '@/components/ui/images/ImageAura';
import { useReader } from '@/context/ReaderProvider.context';
import { getChapterPageImageURLFormat } from '@/lib/helper';
import { PageTypes } from '@/types/chapter';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import HorizontalPagesNavigation from './HorizontalPagesNavigation';

const PageImage = ({ page }: { page: PageTypes }) => {
  const [imageError, setImageError] = useState<boolean>(false);
  const { readerState } = useReader();
  const { slug, chapterSlug } = useParams();

  const { image, slug: pageSlug } = page;

  const chapterPageImageUrl = getChapterPageImageURLFormat(
    slug as string,
    chapterSlug as string,
    image,
  );

  if (imageError) return null;

  return (
    <FlexContainer
      direction="flex-col"
      className="relative w-full"
      data-page={pageSlug}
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

      {readerState.viewMode === 'vertical' && (
        <div className="w-full h-2 bg-transparent"></div>
      )}
      {/* <ImageAura imageUrl={chapterPageImageUrl} /> */}
    </FlexContainer>
  );
};

export default PageImage;

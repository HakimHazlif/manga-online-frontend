'use client';

import ImageAura from '@/components/ui/images/ImageAura';
import { getChapterPageImageURLFormat } from '@/lib/helper';
import { PageTypes } from '@/types/chapter';
import { useState } from 'react';

const PageImage = ({
  chapterParams,
  page,
}: {
  chapterParams: {
    slug: string;
    chapterId: number;
    pageNumber: string;
  };
  page: PageTypes;
}) => {
  const { slug, chapterId } = chapterParams;
  const { image, slug: pageSlug } = page;
  const [imageError, setImageError] = useState<boolean>(false);

  if (imageError) return null;

  return (
    <div className="relative w-full flex justify-center">
      <img
        src={getChapterPageImageURLFormat(slug, chapterId, image)}
        alt={`${slug}: ${pageSlug}`}
        className="h-auto max-w-[90%] block m-auto z-50"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          setImageError(true);
        }}
      />

      <ImageAura
        imageUrl={getChapterPageImageURLFormat(slug, chapterId, image)}
      />
    </div>
  );
};

export default PageImage;

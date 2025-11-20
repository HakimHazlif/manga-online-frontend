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
    chapterSlug: string;
    pageNumber: string;
  };
  page: PageTypes;
}) => {
  const { slug, chapterSlug } = chapterParams;
  const { image, slug: pageSlug } = page;
  const [imageError, setImageError] = useState<boolean>(false);

  if (imageError) return null;

  return (
    <div
      className="relative w-full flex justify-center page"
      data-page={pageSlug}
    >
      <img
        src={getChapterPageImageURLFormat(slug, chapterSlug, image)}
        alt={`${slug}: ${pageSlug}`}
        className="h-auto max-w-[90%] block m-auto z-50"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          setImageError(true);
        }}
      />

      <ImageAura
        imageUrl={getChapterPageImageURLFormat(slug, chapterSlug, image)}
      />
    </div>
  );
};

export default PageImage;

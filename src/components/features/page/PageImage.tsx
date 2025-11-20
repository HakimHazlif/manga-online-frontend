'use client';

import ImageAura from '@/components/ui/images/ImageAura';
import { getChapterPageImageURLFormat } from '@/lib/helper';
import { PageTypes } from '@/types/chapter';
import { useParams } from 'next/navigation';
import { useState } from 'react';

const PageImage = ({ page }: { page: PageTypes }) => {
  const { slug, chapterSlug } = useParams();
  const { image, slug: pageSlug } = page;
  const [imageError, setImageError] = useState<boolean>(false);

  const chapterPageImageUrl = getChapterPageImageURLFormat(
    slug as string,
    chapterSlug as string,
    image,
  );

  console.log(image);
  if (imageError) return null;

  return (
    <div
      className="relative w-full flex justify-center page"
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

      <ImageAura imageUrl={chapterPageImageUrl} />
    </div>
  );
};

export default PageImage;

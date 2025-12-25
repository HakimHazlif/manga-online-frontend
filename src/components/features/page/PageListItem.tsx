import { getChapterPageImageURLFormat } from '@/lib/helper';
import { PageTypes } from '@/types/chapter';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const PageListItem = ({
  page,
  isCurrentPage,
}: {
  page: PageTypes;
  isCurrentPage: boolean;
}) => {
  const router = useRouter();
  const { slug, chapterSlug } = useParams();

  const pageItemRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    if (isCurrentPage) {
      pageItemRef.current?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
      });
    }
  }, [isCurrentPage]);

  return (
    <li
      className={`mb-3 h-[80%] pt-1 ${isCurrentPage ? '' : 'cursor-pointer'}`}
      onClick={() => {
        if (!isCurrentPage) router.push(`./${page.slug}`);
      }}
      id={String(page.slug)}
      ref={pageItemRef}
    >
      <div
        className={`relative h-[72px] w-[55px] mb-0.5 ${isCurrentPage ? 'ring-2 ring-primary-300 ' : 'cursor-pointer'}`}
      >
        <Image
          src={getChapterPageImageURLFormat(
            slug as string,
            chapterSlug as string,
            page.image,
          )}
          alt={`page ${page.slug}`}
          fill
          className="object-fill"
        />
      </div>
      <span className="text-color-2 font-semibold text-sm text-center block">
        [{page.slug}]
      </span>
    </li>
  );
};

export default PageListItem;

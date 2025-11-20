'use client';

import { PageTypes } from '@/types/chapter';
import PageImage from './PageImage';
import { BsViewList } from 'react-icons/bs';
import { PiSlideshow } from 'react-icons/pi';
import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { useEffect } from 'react';

// function isHTMLElement(el: Element): el is HTMLElement {
//   return el instanceof HTMLElement;
// }

const PagesGrid = ({
  pages,
  pageParams,
}: {
  pages: PageTypes[];
  pageParams: {
    slug: string;
    chapterSlug: string;
    pageNumber: string;
  };
}) => {
  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>(
    'vertical',
  );
  // const router = useRouter();

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         console.log(entry);
  //         if (entry.isIntersecting && isHTMLElement(entry.target)) {
  //           const pageNumber = entry.target.dataset.page;
  //           router.replace(
  //             `../../chapters/${pageParams.chapterId}/${pageNumber}`,
  //           );

  //           observer.unobserve(entry.target);
  //         }
  //       });
  //     },
  //     {
  //       root: null,
  //       rootMargin: '0px',
  //       threshold: 0.2,
  //     },
  //   );

  //   document
  //     .querySelectorAll<HTMLElement>('.page')
  //     .forEach((el) => observer.observe(el));

  //   return () => observer.disconnect();
  // }, [pageParams.chapterId, router]);

  return (
    <div className="grid grid-flow-row gap-2 w-full relative">
      <div className="fixed top-40 right-5">
        <div className="bg-surface-1 rounded-full py-3 flex flex-col gap-1 justify-center items-center">
          <button
            onClick={() => setViewMode('vertical')}
            className={`px-3 py-2 rounded transition cursor-pointer ${
              viewMode === 'vertical'
                ? 'text-primary-300'
                : 'hover:bg-surface-hover'
            }`}
            title="قراء عمودية"
          >
            <BsViewList size={20} />
          </button>
          <button
            onClick={() => setViewMode('horizontal')}
            className={`px-3 py-2 rounded transition cursor-pointer ${
              viewMode === 'horizontal'
                ? 'text-primary-300'
                : 'hover:bg-surface-hover'
            }`}
            title="قراءة أفقية"
          >
            <PiSlideshow size={20} />
          </button>
        </div>
      </div>

      {pages?.map((page) => (
        <PageImage key={page.id} chapterParams={pageParams} page={page} />
      ))}
    </div>
  );
};

export default PagesGrid;

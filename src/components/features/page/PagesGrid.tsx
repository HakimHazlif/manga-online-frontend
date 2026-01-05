'use client';

import { useEffect, useRef } from 'react';
import PageImage from './PageImage';
import { useReader } from '@/context/ReaderProvider.context';
import { useParams, useRouter } from 'next/navigation';

const PagesGrid = () => {
  const { readerState, isScrolling, setIsScrolling } = useReader();
  const { pages, viewMode } = readerState;
  const router = useRouter();
  const pageNumber = Number(useParams().pageNumber);

  const pagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (viewMode === 'horizontal') return;

    if (!isScrolling) {
      const index = pages?.findIndex((p) => p.slug === pageNumber);
      const el = pagesRef.current[index ?? 0];
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }

      return;
    }
  }, [pageNumber, viewMode, isScrolling, pages]);

  useEffect(() => {
    if (viewMode === 'horizontal') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slug = Number(entry.target.getAttribute('data-slug'));

            if (!slug) return;

            router.replace(`./${slug}`, {
              scroll: false,
            });
            setIsScrolling(true);
          }
        });
      },
      { root: null, threshold: 0.2 },
    );

    pagesRef.current.forEach((el, index) => {
      if (el) el.setAttribute('data-index', index.toString());
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode, pages, router, pageNumber, setIsScrolling]);

  return (
    <section className="grid grid-flow-row w-full relative gap-3">
      {readerState.pages?.map((page, index) => (
        <PageImage
          key={page.id}
          page={page}
          pageRef={(el) => {
            pagesRef.current[index] = el;
            if (el) el.setAttribute('data-slug', String(page.slug));
          }}
        />
      ))}
    </section>
  );
};

export default PagesGrid;

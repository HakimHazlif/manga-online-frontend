'use client';

import { useReader } from '@/context/ReaderProvider.context';
import { getChapterPageImageURLFormat } from '@/lib/helper';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';

const PagesListScroll = () => {
  const router = useRouter();
  const { readerState, dispatchToggles, readerToggles } = useReader();
  const { slug, chapterSlug } = useParams();
  const { showFooter } = readerToggles;
  const { pages, currentPage } = readerState;

  // const containerRef = useRef<HTMLUListElement | null>(null);
  // const currentRef = useRef<HTMLLIElement | null>(null);

  // if (!currentPage) return notFound();
  console.log(pages);

  return (
    <div
      className={`w-full overflow-hidden transition-[height] duration-400 ease-out  ${showFooter ? 'h-32 bg-black/60' : 'h-8'} fixed bottom-0 z-[500]`}
      onMouseEnter={() => dispatchToggles({ type: 'open-footer' })}
      onMouseLeave={() => dispatchToggles({ type: 'close-footer' })}
    >
      {showFooter && (
        <div className="relative -bottom-2 padding-x">
          <ul
            className="grid gap-2 grid-flow-col overflow-x-auto scrollbar-custom scroll-smooth"
            // ref={containerRef}
            style={{ overflowX: 'auto' }}
          >
            {pages.map((p) => (
              <li
                key={p.id}
                className={`mb-3 h-[80%] pt-1 ${p.slug === currentPage?.slug ? '' : 'cursor-pointer'}`}
                // ref={p.slug === page.slug ? currentRef : null}
                onClick={() => {
                  if (p.slug !== currentPage?.slug) router.push(`./${p.slug}`);
                }}
                id={String(p.slug)}
              >
                <div
                  className={`relative h-[97px] w-[62px] mb-0.5 overflow-hidden ${p.slug === currentPage?.slug ? 'ring-2 ring-primary-300 ' : 'cursor-pointer'}`}
                >
                  <Image
                    src={getChapterPageImageURLFormat(
                      slug as string,
                      chapterSlug as string,
                      p.image,
                    )}
                    alt={`page ${p.slug}`}
                    fill
                    className="object-fill"
                  />
                </div>
                <span className="text-color-2 font-semibold text-sm text-center block">
                  [{p.slug}]
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default PagesListScroll;

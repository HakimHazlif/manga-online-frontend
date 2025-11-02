'use client';

import Spinner from '@/components/ui/loading/Spinner';
import Pagination from '@/components/ui/Pagination';
import { useMangaChapters } from '@/hooks/chapter/useChapter.hook';
import { getDateAgoFormat, isNewItemExpired } from '@/lib/helper';
import { Chapter } from '@/types/chapter';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';

const ChaptersPage = () => {
  const { mangaId } = useParams();
  const router = useRouter();
  const { chapters, pagination, isLoading } = useMangaChapters(Number(mangaId));

  const searchParams = useSearchParams();

  const totalPages: number = pagination?.pages ?? 1;
  const itemsOrder: string = searchParams.get('sortOrder') ?? 'DESC';

  const handleOrderChange = (order: 'ASC' | 'DESC') => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sortOrder', order);
    router.push(`?${params.toString()}`);
  };

  if (isLoading)
    return (
      <div className="py-20">
        <Spinner />
      </div>
    );

  return (
    <article className="bg-sureface-2 rounded-xl p-6 border border-color-6/50">
      <div className="flex justify-between items-center mb-6 text-color-1">
        <h3 className="text-xl font-bold mb-4">الفصول</h3>

        {itemsOrder === 'ASC' ? (
          <button
            onClick={() => handleOrderChange('DESC')}
            className="p-2 rounded-full hover:bg-surface-hover cursor-pointer"
          >
            <FaSortAmountDown size={23} />
          </button>
        ) : (
          <button
            onClick={() => handleOrderChange('ASC')}
            className="p-2 rounded-full hover:bg-surface-hover cursor-pointer"
          >
            <FaSortAmountUp size={23} />
          </button>
        )}
      </div>
      <div className="space-y-3">
        {chapters?.map((chapter: Chapter) => (
          <div
            key={chapter.id}
            className="flex items-center justify-between px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-hover transition-colors cursor-pointer group"
            data-testid="chapter-element"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-8 bg-gradient-to-br from-primary-300 to-primary-500 rounded-lg flex items-center justify-center font-bold text-sm">
                {chapter.number}
              </div>
              <div>
                <h4 className="font-medium text-color-1 group-hover:text-primary-400 transition-colors">
                  الفصل {chapter.number}: {chapter.name}
                </h4>
                <p className="text-color-4 text-sm">
                  {getDateAgoFormat(chapter.createdAt)}
                </p>
              </div>
            </div>
            {isNewItemExpired(chapter.createdAt) && (
              <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
                جديد
              </span>
            )}
          </div>
        ))}
      </div>

      <Pagination totalPages={totalPages} />
    </article>
  );
};

export default ChaptersPage;

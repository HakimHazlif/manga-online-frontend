'use client';

import ChapterItem from '@/components/features/chapter/ChapterItem';
import ChaptersControlBar from '@/components/features/chapter/ChaptersControlBar';
import Spinner from '@/components/ui/loading/Spinner';
import Pagination from '@/components/ui/Pagination';
import { useMangaChapters } from '@/hooks/chapter/useChapter.hook';
import { Chapter } from '@/types/chapter';
import { useParams } from 'next/navigation';

const ChaptersPage = () => {
  const { mangaId } = useParams();
  const { chapters, pagination, isLoading } = useMangaChapters(Number(mangaId));

  const totalPages: number = pagination?.pages ?? 1;

  if (isLoading)
    return (
      <div className="py-20">
        <Spinner />
      </div>
    );

  return (
    <article className="bg-sureface-2 rounded-xl p-6 border border-color-6/50">
      <div className="space-y-3">
        <ChaptersControlBar />

        {chapters?.map((chapter: Chapter) => (
          <ChapterItem key={chapter.id} chapter={chapter} />
        ))}
      </div>

      <div className="pb-5 pt-10 flex justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </article>
  );
};

export default ChaptersPage;

'use client';

import { useChapter } from '@/lib/features/chapter/useChapter';
import Spinner from './ui/Spinner';
import { Chapter } from '@/types/chapter';
import { getDateAgoFormat, isNewItemExpired } from '@/utils/helper';

const MangaChapters = ({ mangaId }: { mangaId: number }) => {
  const { chapters, pagination, isLoading } = useChapter(mangaId); // change that by add fingChaptersByMangaSlug in the server for recieve slug param from useParams inside the useChapter hook

  if (isLoading)
    return (
      <div className="py-20">
        <Spinner />
      </div>
    );

  return (
    <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
      <h3 className="text-xl font-bold mb-4">الفصول</h3>
      <div className="space-y-3">
        {chapters?.map((chapter: Chapter) => (
          <div
            key={chapter.number}
            className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-300 to-primary-500 rounded-lg flex items-center justify-center font-bold text-sm">
                {chapter.number}
              </div>
              <div>
                <h4 className="font-medium group-hover:text-primary-400 transition-colors">
                  الفصل {chapter.number}: {chapter.name}
                </h4>
                <p className="text-zinc-400 text-sm">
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
    </div>
  );
};

export default MangaChapters;

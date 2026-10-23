import ChapterDropdowns from '@/components/features/chapter/ChapterDropdowns';
import ChapterReader from '@/components/features/chapter/ChapterReader';
import ReaderHeader from '@/components/features/chapter/ReaderHeader';
import PagesListNavigation from '@/components/features/page/PagesListNavigation';
import CommentsContextProvider from '@/context/CommentsProvider.context';
import { ChapterApiService } from '@/services/chapters/chapter.api.service';
import { MangaApiService } from '@/services/manga/manga.api.service';
import { Manga } from '@/types/manga';

const ChapterPage = async ({
  params,
}: {
  params: Promise<{
    slug: string;
    chapterSlug: string;
    pageNumber: string;
  }>;
}) => {
  const pageParams = await params;

  const manga: Manga = await MangaApiService.getBySlug(pageParams.slug);
  const chapter = await ChapterApiService.getCachedChapter({
    chapterSlug: pageParams.chapterSlug,
    mangaSlug: pageParams.slug,
  })();

  return (
    <CommentsContextProvider>
      <main className="absolute dark:bg-black bg-background inset-0 h-full w-full">
        <ReaderHeader mangaName={manga.name} chapter={chapter} />

        <ChapterReader chapter={chapter} />

        <PagesListNavigation />

        <ChapterDropdowns chapter={chapter} />
      </main>
    </CommentsContextProvider>
  );
};

export default ChapterPage;

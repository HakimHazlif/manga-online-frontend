import ChapterDropdowns from '@/components/features/chapter/ChapterDropdowns';
import ChapterReader from '@/components/features/chapter/ChapterReader';
import ReaderHeader from '@/components/features/chapter/ReaderHeader';
import PagesListNavigation from '@/components/features/page/PagesListNavigation';
import CommentsContextProvider from '@/context/CommentsProvider.context';
import { getCachedChapter } from '@/services/chapter.action';
import { getManga } from '@/services/manga.action';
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

  const manga: Manga = await getManga(pageParams.slug);
  const chapter = await getCachedChapter(
    pageParams.chapterSlug,
    pageParams.slug,
  )();

  return (
    <main className="absolute bg-black inset-0 h-full w-full">
      <CommentsContextProvider>
        <ReaderHeader mangaName={manga.name} chapter={chapter} />

        <ChapterReader chapter={chapter} />

        <PagesListNavigation />

        <ChapterDropdowns chapter={chapter} />
      </CommentsContextProvider>

      {/* <section className="padding-x">
        <ChapterInfo chapter={chapter} />
        <ChapterNavigationButtons />
      </section>


      <section className="padding-x mt-10">
        <ChapterNavigationButtons hideHorizontalView />
      </section>

      <CommentsContextProvider>
        <Comments itemId={chapter.id} category={CommentableTypes.chapters} />
      </CommentsContextProvider> */}
    </main>
  );
};

export default ChapterPage;

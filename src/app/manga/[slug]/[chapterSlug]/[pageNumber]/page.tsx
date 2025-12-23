import ChapterInfo from '@/components/features/chapter/ChapterInfo';
import ChapterNavigationButtons from '@/components/features/chapter/ChapterNavigationButtons';
import ChapterReader from '@/components/features/chapter/ChapterReader';
import ReaderHeader from '@/components/features/chapter/ReaderHeader';
import Comments from '@/components/features/comment/Comments';
import PagesListScroll from '@/components/features/page/PagesListScroll';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Logo from '@/components/ui/images/Logo';
import CommentsContextProvider from '@/context/CommentsProvider.context';
import { getCachedChapter } from '@/services/chapter.action';
import { CommentableTypes } from '@/types/enums';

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

  const chapter = await getCachedChapter(
    pageParams.chapterSlug,
    pageParams.slug,
  )();

  return (
    <main className="absolute bg-background inset-0">
      <ReaderHeader />

      <ChapterReader chapter={chapter} />

      <PagesListScroll />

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

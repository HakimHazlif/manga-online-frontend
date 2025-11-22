import ChapterInfo from '@/components/features/chapter/ChapterInfo';
import ChapterNavigationButtons from '@/components/features/chapter/ChapterNavigationButtons';
import ChapterReader from '@/components/features/chapter/ChapterReader';
import { getCachedChapter } from '@/services/chapter.action';
import { PageTypes } from '@/types/chapter';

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

  const { prevSlug, nextSlug } = chapter;
  const pages = chapter.pages as PageTypes[];

  return (
    <main className="mt-5">
      <section className="padding-x">
        <ChapterInfo chapter={chapter} />
        <ChapterNavigationButtons prevSlug={prevSlug} nextSlug={nextSlug} />
      </section>

      <ChapterReader pages={pages} />

      <section className="padding-x mt-10">
        <ChapterNavigationButtons
          prevSlug={prevSlug}
          nextSlug={nextSlug}
          hideHorizontalView
        />
      </section>
    </main>
  );
};

export default ChapterPage;

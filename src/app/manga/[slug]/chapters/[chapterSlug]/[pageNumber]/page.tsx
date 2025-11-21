import ChapterInfo from '@/components/features/chapter/ChapterInfo';
import PageNavigationButtons from '@/components/features/page/PageNavigationButtons';
import PagesGrid from '@/components/features/page/PagesGrid';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import Text from '@/components/ui/text/Text';
import { getDateAgoFormat } from '@/lib/helper';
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
        <PageNavigationButtons prevSlug={prevSlug} nextSlug={nextSlug} />
      </section>

      <PagesGrid pages={pages} />

      <section className="padding-x mt-10">
        <PageNavigationButtons prevSlug={prevSlug} nextSlug={nextSlug} />
      </section>
    </main>
  );
};

export default ChapterPage;

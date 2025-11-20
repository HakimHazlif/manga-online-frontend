import PagesGrid from '@/components/features/page/PagesGrid';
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

  const pages = chapter.pages as PageTypes[];

  return (
    <main>
      <PagesGrid pages={pages} />
    </main>
  );
};

export default ChapterPage;

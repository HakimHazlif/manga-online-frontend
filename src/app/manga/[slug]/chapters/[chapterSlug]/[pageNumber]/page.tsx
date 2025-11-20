import PagesGrid from '@/components/features/page/PagesGrid';
import { getChapter } from '@/services/chapter.action';
import { PageTypes } from '@/types/chapter';
import { unstable_cache } from 'next/cache';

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
  const getCachedChapter = unstable_cache(
    async () => getChapter(pageParams.chapterSlug, pageParams.slug),
    [pageParams.chapterSlug],
    {
      tags: ['chapters'],
      revalidate: 1800,
    },
  );
  const chapter = await getCachedChapter();
  const pages = chapter.pages as PageTypes[];

  return (
    <main>
      <PagesGrid pages={pages} pageParams={pageParams} />
    </main>
  );
};

export default ChapterPage;

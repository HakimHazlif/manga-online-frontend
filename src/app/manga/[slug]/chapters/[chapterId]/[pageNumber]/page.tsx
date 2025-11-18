import PageImage from '@/components/features/page/PageImage';
import { getChapter } from '@/services/chapter.action';
import { unstable_cache } from 'next/cache';

const ChapterPage = async ({
  params,
}: {
  params: Promise<{
    slug: string;
    chapterId: number;
    pageNumber: string;
  }>;
}) => {
  const pageParams = await params;
  const getCachedChapter = unstable_cache(
    async () => getChapter(pageParams.chapterId),
    [String(pageParams.chapterId)],
    {
      tags: ['chapters'],
      revalidate: 1800,
    },
  );
  const { pages } = await getCachedChapter();

  return (
    <main>
      <div className="grid grid-flow-row gap-2 w-full">
        {pages?.map((page) => (
          <PageImage key={page.id} chapterParams={pageParams} page={page} />
        ))}
      </div>
    </main>
  );
};

export default ChapterPage;

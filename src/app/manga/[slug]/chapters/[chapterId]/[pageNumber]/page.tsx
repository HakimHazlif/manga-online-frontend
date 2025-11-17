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
  const param = await params;
  const getCachedChapter = unstable_cache(
    async () => getChapter(param.chapterId),
    [String(param.chapterId)],
    {
      tags: ['chapters'],
      revalidate: 1800,
    },
  );
  const cachedChapter = await getCachedChapter();
  console.log(cachedChapter);
  return <main></main>;
};

export default ChapterPage;

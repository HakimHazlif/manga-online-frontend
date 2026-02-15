import { chapterApi, mangaApi } from '@/constants/url';
import { getRequest } from '@/lib/fetchData';
import { Chapter } from '@/types/chapter';
import { MetadataType } from '@/types/Metadata';
import { unstable_cache } from 'next/cache';

export const getTheFirstChapterOfManga = async (
  mangaId: number,
): Promise<{ data: Chapter[]; pagination: MetadataType }> => {
  return await getRequest.fetchMultipleItemsData<Chapter[]>(
    `${chapterApi}?mangaId=${mangaId}&number[in]=01,1`,
  );
};

export const getChapter = async (
  chapterSlug: string,
  mangaSlug: string,
): Promise<Chapter> => {
  getRequest.setRequestOptions({
    next: { revalidate: 1800 },
  });

  const data = await getRequest.fetchMultipleItemsData<Chapter[]>(
    `${mangaApi}/slug/${mangaSlug}/chapters?slug=${chapterSlug}`,
  );

  return data.data[0];
};

export const getCachedChapter = (
  chapterSlug: string,
  mangaSlug: string,
): (() => Promise<Chapter>) =>
  unstable_cache(
    async () => getChapter(chapterSlug, mangaSlug),
    [chapterSlug],
    {
      tags: ['chapters'],
      revalidate: 1800,
    },
  );

import { fetchMultipleItemsData, fetchSingleItemData } from '@/lib/fetchData';
import { Chapter } from '@/types/chapter';
import { MetadataType } from '@/types/Metadata';

const URL_API = `${process.env.API_URL_BASE}/chapters`;

export const getChapterOfManga = async (
  mangaId: number,
  currentPage: number,
  sortOrder: string,
): Promise<{ data: Chapter[]; pagination: MetadataType }> => {
  return await fetchMultipleItemsData<Chapter[]>({
    url: `${URL_API}?mangaId=${mangaId}&sortBy=number&sortOrder=${sortOrder}&page=${currentPage}`,
  });
};

export const getTheFirstChapterOfManga = async (
  mangaId: number,
): Promise<{ data: Chapter[]; pagination: MetadataType }> => {
  return await fetchMultipleItemsData<Chapter[]>({
    url: `${URL_API}?mangaId=${mangaId}&limit=1&sortBy=number&sortOrder=ASC`,
  });
};

export const getChapter = async (chapterId: number) => {
  return await fetchSingleItemData<Chapter>({
    url: `${URL_API}/${chapterId}`,
    options: {
      next: { revalidate: 1800 },
    },
  });
};

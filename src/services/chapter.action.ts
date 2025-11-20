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
    url: `${URL_API}?mangaId=${mangaId}&number[in]=01,1`,
  });
};

export const getChapter = async (chapterSlug: string, mangaSlug: string) => {
  return await fetchSingleItemData<Chapter>({
    url: `${URL_API}/slug/${chapterSlug}/${mangaSlug}`,
    options: {
      next: { revalidate: 1800 },
    },
  });
};

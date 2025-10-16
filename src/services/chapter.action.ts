import { Chapter } from '@/types/chapter';
import { MetadataType } from '@/types/Metadata';
import { fetchData } from '@/lib/fetchData';

const URL_API = `${process.env.API_URL_BASE}/chapters`;

export const getChapterOfManga = async (
  mangaId: number,
  currentPage: number,
  sortOrder: string,
): Promise<{ data: Chapter[]; pagination: MetadataType }> => {
  return (await fetchData<Chapter[]>({
    url: `${URL_API}?mangaId=${mangaId}&sortBy=number&sortOrder=${sortOrder}&page=${currentPage}`,
    getPagination: true,
  })) as { data: Chapter[]; pagination: MetadataType };
};

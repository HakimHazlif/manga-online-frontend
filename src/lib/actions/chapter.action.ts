import { URL_API } from '@/constants/url';
import { Chapter } from '@/types/chapter';
import { MetadataType } from '@/types/Metadata';
import { fetchData } from '@/utils/fetchData';

export const getChapterOfManga = async (
  mangaId: number,
  currentPage: number,
  sortOrder: string,
): Promise<[Chapter[], MetadataType]> => {
  return (await fetchData<Chapter[]>({
    url: `${URL_API}/chapters?mangaId=${mangaId}&sortBy=number&sortOrder=${sortOrder}&page=${currentPage}`,
    getPagination: true,
  })) as [Chapter[], MetadataType];
};

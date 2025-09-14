'use server';

import { URL_API } from '@/constants/url';
import { Manga } from '@/types/manga';
import { fetchData } from '@/utils/fetchData';

const defaultErrorMsg: string = 'فشل في جلب المانغا';

export const getPopularManga = async (): Promise<Manga[]> => {
  return (await fetchData<Manga[]>({
    url: `${URL_API}/manga?sortBy=views&limit=10`,
    options: {
      cache: 'force-cache',
      next: {
        revalidate: 60 * 60 * 24,
      },
    },
    defaultErrorMsg,
  })) as Manga[];
};

export const getManga = async (slug: string): Promise<Manga> => {
  return (await fetchData<Manga>({
    url: `${URL_API}/manga/slug/${slug}`,
    defaultErrorMsg,
  })) as Manga;
};

export const getSimilarManga = async (mangaId: number) => {
  return (await fetchData<Manga[]>({
    url: `${URL_API}/manga/${mangaId}/similar`,
    defaultErrorMsg,
  })) as Manga[];
};

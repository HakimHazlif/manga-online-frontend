'use server';

import { Manga } from '@/types/manga';
import { fetchData } from '@/lib/fetchData';

const URL_API = `${process.env.API_URL_BASE}/manga`;

const defaultErrorMsg: string = 'فشل في جلب المانغا';

export const getPopularManga = async (): Promise<Manga[]> => {
  return (await fetchData<Manga[]>({
    url: `${URL_API}?sortBy=views&limit=10`,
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
    url: `${URL_API}/slug/${slug}`,
    defaultErrorMsg,
  })) as Manga;
};

export const getSimilarManga = async (mangaId: number) => {
  return (await fetchData<Manga[]>({
    url: `${URL_API}/${mangaId}/similar`,
    defaultErrorMsg,
  })) as Manga[];
};

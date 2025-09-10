'use server';

import { URL_API } from '@/constants/url';
import { Manga } from '@/types/manga';
import { fetchData } from '@/utils/fetchData';

export const getPopularManga = async (): Promise<Manga[]> => {
  return await fetchData<Manga[]>(
    `${URL_API}/manga?sortBy=views&limit=10`,
    {
      cache: 'force-cache',
      next: {
        revalidate: 60 * 60 * 24,
      },
    },
    'فشل في جلب المانغا',
  );
};

export const getManga = async (slug: string): Promise<Manga> => {
  return await fetchData<Manga>(
    `${URL_API}/manga/slug/${slug}`,
    {},
    'فشل في جلب المانغا',
  );
};

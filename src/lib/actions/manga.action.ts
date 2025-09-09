'use server';

import { URL_API } from '@/constants/url';
import { Manga } from '@/types/manga';

export const getPopularManga = async () => {
  try {
    const res = await fetch(`${URL_API}/manga?sortBy=views&limit=10`, {
      cache: 'force-cache',
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    const data = await res.json();
    return data.data as Manga[];
  } catch (err) {
    throw new Error((err as Error)?.message || 'فشل في جلب المانغا');
  }
};

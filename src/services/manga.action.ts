'use server';

import { Manga } from '@/types/manga';
import { Bookmark, BookmarkStatus } from '@/types/bookmark.type';
import { fetchMultipleItemsData, fetchSingleItemData } from '@/lib/fetchData';

const URL_API = `${process.env.API_URL_BASE}/manga`;

const defaultErrorMsg: string = 'فشل في جلب المانغا';

export const getPopularManga = async (): Promise<Manga[]> => {
  const items = await fetchMultipleItemsData<Manga[]>({
    url: `${URL_API}?sortBy=views&limit=10`,
    options: {
      cache: 'force-cache',
      next: {
        revalidate: 60 * 60 * 24,
      },
    },
    defaultErrorMsg,
  });

  return items.data;
};

export const getManga = async (slug: string): Promise<Manga> => {
  return (await fetchSingleItemData<Manga>({
    url: `${URL_API}/slug/${slug}`,
    defaultErrorMsg,
  })) as Manga;
};

export const getSimilarManga = async (mangaId: number) => {
  const items = await fetchMultipleItemsData<Manga[]>({
    url: `${URL_API}/${mangaId}/similar`,
    defaultErrorMsg,
  });

  return items.data;
};

export const getBookmarkedManga = async (
  mangaId: number,
): Promise<Bookmark> => {
  return await fetchSingleItemData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    },
    defaultErrorMsg: 'فشل العثور على الإشارة المرجعية للمانجا',
  });
};

export const addMangaToBookmarks = async ({
  mangaId,
  status = BookmarkStatus.OnHold,
}: {
  mangaId: number;
  status?: BookmarkStatus;
}): Promise<Bookmark> => {
  return await fetchSingleItemData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: status,
      }),
      credentials: 'include',
    },
    defaultErrorMsg: 'فشل إضافة الإشارة المرجعية للمانجا',
  });
};

export const removeMangaFromBookmarks = async ({
  mangaId,
}: {
  mangaId: number;
}): Promise<Bookmark> => {
  return await fetchSingleItemData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    },
    defaultErrorMsg: 'فشل إزالة الإشارة المرجعية للمانجا',
  });
};

export const updateBookmarkedMangaStatus = async ({
  mangaId,
  status,
}: {
  mangaId: number;
  status: BookmarkStatus;
}): Promise<Bookmark> => {
  return await fetchSingleItemData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status,
      }),
      credentials: 'include',
    },
    defaultErrorMsg: 'فشل تحديث حالة الإشارة المرجعية للمانجا',
  });
};

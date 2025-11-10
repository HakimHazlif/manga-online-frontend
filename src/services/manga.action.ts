'use server';

import { Manga } from '@/types/manga';
import { fetchData } from '@/lib/fetchData';
import { Bookmark, BookmarkStatus } from '@/types/bookmark.type';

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

export const getBookmarkedManga = async (
  mangaId: number,
): Promise<Bookmark> => {
  return (await fetchData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    defaultErrorMsg: 'فشل العثور على الإشارة المرجعية للمانجا',
  })) as Bookmark;
};

export const addMangaToBookmarks = async ({
  mangaId,
  status,
}: {
  mangaId: number;
  status: BookmarkStatus;
}): Promise<Bookmark> => {
  return (await fetchData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: status || BookmarkStatus.OnHold,
      }),
    },
    defaultErrorMsg: 'فشل إضافة الإشارة المرجعية للمانجا',
  })) as Bookmark;
};

export const removeMangaFromBookmarks = async ({
  mangaId,
}: {
  mangaId: number;
}): Promise<Bookmark> => {
  return (await fetchData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    defaultErrorMsg: 'فشل إزالة الإشارة المرجعية للمانجا',
  })) as Bookmark;
};

export const updateBookmarkedMangaStatus = async ({
  mangaId,
  status,
}: {
  mangaId: number;
  status: BookmarkStatus;
}): Promise<Bookmark> => {
  return (await fetchData<Bookmark>({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status,
      }),
    },
    defaultErrorMsg: 'فشل تحديث حالة الإشارة المرجعية للمانجا',
  })) as Bookmark;
};

import { Manga, MangaRating } from '@/types/manga';
import {
  Bookmark,
  BookmarksCount,
  BookmarkStatus,
} from '@/types/bookmark.type';
import {
  deleteItemQuery,
  fetchMultipleItemsData,
  fetchSingleItemData,
} from '@/lib/fetchData';
import { Favorite, FavoritesCount } from '@/types/favorite';
import { Rating } from '@/types/rating';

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

export const getMangaBookmarksCount = async (
  mangaId: number,
): Promise<BookmarksCount> => {
  return await fetchSingleItemData<BookmarksCount>({
    url: `${URL_API}/${mangaId}/bookmarks/count`,
    options: {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    defaultErrorMsg: 'فشل العثور على عدد الإشارات المرجعية للمانجا المعنية',
  });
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
}): Promise<object> => {
  return await deleteItemQuery({
    url: `${URL_API}/${mangaId}/bookmarks`,
    options: {
      method: 'DELETE',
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

export const getMangaFavoritesCount = async (
  mangaId: number,
): Promise<FavoritesCount> => {
  return await fetchSingleItemData<FavoritesCount>({
    url: `${URL_API}/${mangaId}/favorites/count`,
    options: {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    defaultErrorMsg: 'فشل العثور على عدد الإعجابات للمانجا المعنية',
  });
};

export const getFavoritedManga = async (mangaId: number): Promise<Favorite> => {
  return await fetchSingleItemData<Favorite>({
    url: `${URL_API}/${mangaId}/favorites`,
    options: {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    },
    defaultErrorMsg: 'فشل العثور على إعجاب للمانجا',
  });
};

export const addMangaToFavorites = async ({
  mangaId,
}: {
  mangaId: number;
}): Promise<Favorite> => {
  return await fetchSingleItemData<Favorite>({
    url: `${URL_API}/${mangaId}/favorites`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    },
    defaultErrorMsg: 'فشل إضافة إعجاب للمانجا',
  });
};

export const removeMangaFromFavorites = async ({
  mangaId,
}: {
  mangaId: number;
}): Promise<object> => {
  return await deleteItemQuery({
    url: `${URL_API}/${mangaId}/favorites`,
    options: {
      method: 'DELETE',
      credentials: 'include',
    },
    defaultErrorMsg: 'فشل إزالة إعجاب للمانجا',
  });
};

export const getMangaRating = async (
  mangaId: number,
  { byGuest = false }: { byGuest?: boolean } = {},
): Promise<Rating> => {
  const headerOptions: RequestInit = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (!byGuest) headerOptions.credentials = 'include';

  return await fetchSingleItemData<Rating>({
    url: `${URL_API}/${mangaId}/ratings${byGuest ? '/guest' : ''}`,
    options: headerOptions,
    defaultErrorMsg: 'فشل العثور على تقييم المانجا',
  });
};

export const addMangaRating = async ({
  mangaId,
  score,
  byGuest = false,
}: {
  mangaId: number;
  score: number;
  byGuest?: boolean;
}): Promise<Rating> => {
  const headerOptions: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      score,
    }),
  };

  if (!byGuest) headerOptions.credentials = 'include';

  return await fetchSingleItemData<Rating>({
    url: `${URL_API}/${mangaId}/ratings${byGuest ? '/guest' : ''}`,
    options: headerOptions,
    defaultErrorMsg: 'فشل إضافة تقييم للمانجا',
  });
};

export const updateMangaRating = async ({
  mangaId,
  score,
  byGuest = false,
}: {
  mangaId: number;
  score: number;
  byGuest?: boolean;
}): Promise<Rating> => {
  const headerOptions: RequestInit = {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      score,
    }),
  };

  if (!byGuest) headerOptions.credentials = 'include';

  return await fetchSingleItemData<Rating>({
    url: `${URL_API}/${mangaId}/ratings${byGuest ? '/guest' : ''}`,
    options: headerOptions,
    defaultErrorMsg: 'فشل تحديث حالة الإشارة المرجعية للمانجا',
  });
};

export const removeMangaRating = async ({
  mangaId,
  byGuest = false,
}: {
  mangaId: number;
  byGuest?: boolean;
}): Promise<object> => {
  const headerOptions: RequestInit = {
    method: 'DELETE',
  };

  if (!byGuest) headerOptions.credentials = 'include';

  return await deleteItemQuery({
    url: `${URL_API}/${mangaId}/ratings`,
    options: headerOptions,
    defaultErrorMsg: 'فشل إزالة تقييم المانجا',
  });
};

export const getMangeRatingAvrage = async (
  mangaId: number,
): Promise<MangaRating> => {
  return await fetchSingleItemData({
    url: `${URL_API}/${mangaId}/ratings/avrage`,
    options: {
      method: 'GET',
    },
    defaultErrorMsg: 'فشل إزالة تقييم المانجا',
  });
};

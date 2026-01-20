import { Manga } from '@/types/manga';
import { Bookmark, BookmarkStatus } from '@/types/bookmark.type';
import {
  deleteRequest,
  getRequest,
  patchRequest,
  postRequest,
} from '@/lib/fetchData';
import { Favorite } from '@/types/favorite';
import { Rating } from '@/types/rating';
import { mangaApi } from '@/constants/url';

const defaultErrorMsg: string = 'فشل في جلب المانغا';

export const getPopularManga = async (): Promise<Manga[]> => {
  const items = await getRequest
    .setRequestOptions({
      cache: 'force-cache',
      next: {
        revalidate: 60 * 60 * 24,
      },
    })
    .fetchMultipleItemsData<Manga[]>(`${mangaApi}?sortBy=views&limit=10`, {
      defaultErrorMsg,
    });

  return items.data;
};

export const getManga = async (slug: string): Promise<Manga> => {
  return await getRequest.fetchSingleItemData<Manga>(
    `${mangaApi}/slug/${slug}`,
    { defaultErrorMsg },
  );
};

export const addMangaToBookmarks = async ({
  mangaId,
  status = BookmarkStatus.OnHold,
}: {
  mangaId: number;
  status?: BookmarkStatus;
}): Promise<Bookmark> => {
  return await postRequest
    .includeCredentials()
    .setBody(
      JSON.stringify({
        status: status,
      }),
    )
    .fetchSingleItemData<Bookmark>(`${mangaApi}/${mangaId}/bookmarks`, {
      defaultErrorMsg: 'فشل إضافة الإشارة المرجعية للمانجا',
    });
};

export const removeMangaFromBookmarks = async ({
  mangaId,
}: {
  mangaId: number;
}): Promise<object> => {
  return await deleteRequest
    .includeCredentials()
    .fetchSingleItemData<Bookmark>(`${mangaApi}/${mangaId}/bookmarks`, {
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
  return await patchRequest
    .includeCredentials()
    .setBody(
      JSON.stringify({
        status,
      }),
    )
    .fetchSingleItemData<Bookmark>(`${mangaApi}/${mangaId}/bookmarks`, {
      defaultErrorMsg: 'فشل تحديث حالة الإشارة المرجعية للمانجا',
    });
};

export const addMangaToFavorites = async ({
  mangaId,
}: {
  mangaId: number;
}): Promise<Favorite> => {
  return await postRequest
    .includeCredentials()
    .fetchSingleItemData<Favorite>(`${mangaApi}/${mangaId}/favorites`, {
      defaultErrorMsg: 'فشل إضافة إعجاب للمانجا',
    });
};

export const removeMangaFromFavorites = async ({
  mangaId,
}: {
  mangaId: number;
}): Promise<object> => {
  return await deleteRequest
    .includeCredentials()
    .fetchSingleItemData(`${mangaApi}/${mangaId}/favorites`, {
      defaultErrorMsg: 'فشل إزالة إعجاب للمانجا',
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
  if (!byGuest) postRequest.includeCredentials();

  return await postRequest
    .setBody(
      JSON.stringify({
        score,
      }),
    )
    .fetchSingleItemData<Rating>(
      `${mangaApi}/${mangaId}/ratings${byGuest ? '/guest' : ''}`,
      {
        defaultErrorMsg: 'فشل إضافة تقييم للمانجا',
      },
    );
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
  if (!byGuest) patchRequest.includeCredentials();

  return await patchRequest
    .setBody(
      JSON.stringify({
        score,
      }),
    )
    .fetchSingleItemData<Rating>(
      `${mangaApi}/${mangaId}/ratings${byGuest ? '/guest' : ''}`,
      {
        defaultErrorMsg: 'فشل تحديث تقييم المانجا',
      },
    );
};

export const removeMangaRating = async ({
  mangaId,
  byGuest = false,
}: {
  mangaId: number;
  byGuest?: boolean;
}): Promise<object> => {
  if (!byGuest) deleteRequest.includeCredentials();

  return await deleteRequest.fetchSingleItemData<Rating>(
    `${mangaApi}/${mangaId}/ratings`,
    {
      defaultErrorMsg: 'فشل إزالة تقييم المانجا',
    },
  );
};

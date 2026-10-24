import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import {
  BookmarksCount,
  BookmarkStatus,
  MangaBookmark,
} from '@/types/bookmark.type';

export class MangaBookmarkApiService {
  private static API_ROUTE = SERVER_API.MANGA;
  private static formatApi = (mangaId: string) =>
    `${this.API_ROUTE}/${mangaId}/bookmarks`;

  static async getList(mangaId: string) {
    const options: RequestInit = {
      method: 'GET',
      credentials: 'include',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne<MangaBookmark>(this.formatApi(mangaId), {
      options,
      defaultErrorMsg: 'فشل إيجاد قائمة الإشارات المرجعية للمانجا',
      errorType: 'silent',
    });
  }

  static async getCount(mangaId: string) {
    const options: RequestInit = {
      method: 'GET',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne<BookmarksCount>(
      `${this.formatApi(mangaId)}/count`,
      {
        options,
        errorType: 'silent',
      },
    );
  }

  static async addToList({
    mangaId,
    status = BookmarkStatus.OnHold,
  }: {
    mangaId: string;
    status?: BookmarkStatus;
  }): Promise<MangaBookmark> {
    const options: RequestInit = {
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify({
        status: status,
      }),
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne(this.formatApi(mangaId), {
      options,
      defaultErrorMsg: 'فشل إضافة الإشارة المرجعية للمانجا',
    });
  }

  static async removeFromList({
    mangaId,
  }: {
    mangaId: string;
  }): Promise<object> {
    const fetcher = new Responser();
    return await fetcher.fetchOne(this.formatApi(mangaId), {
      options: { method: 'DELETE', credentials: 'include' },
      defaultErrorMsg: 'فشل إزالة الإشارة المرجعية للمانجا',
    });
  }

  static async updateStatus({
    mangaId,
    status,
  }: {
    mangaId: string;
    status: BookmarkStatus;
  }): Promise<MangaBookmark> {
    const options: RequestInit = {
      method: 'PATCH',
      credentials: 'include',
      body: JSON.stringify({
        status: status,
      }),
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne(this.formatApi(mangaId), {
      options,
      defaultErrorMsg: 'فشل تحديث حالة الإشارة المرجعية للمانجا',
    });
  }
}

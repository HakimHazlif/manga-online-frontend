import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { BookmarksCount } from '@/features/bookmark/types/BookmarksCount';
import { MangaBookmark } from '@/features/bookmark/_manga/types/mangaBookmark';
import { BookmarkStatus } from '@/features/bookmark/enums/bookmarkStatus';

export class MangaBookmarkApiService {
  private static API_ROUTE = SERVER_API.MANGA;
  private static formatApi = (mangaId: string) =>
    `${this.API_ROUTE}/${mangaId}/bookmarks`;

  static async get(mangaId: string) {
    const options: RequestInit = {
      method: 'GET',
      credentials: 'include',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne<MangaBookmark>(this.formatApi(mangaId), {
      options,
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
    id,
    status = BookmarkStatus.OnHold,
  }: {
    id: string;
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
    return await fetcher.fetchOne(this.formatApi(id), {
      options,
      defaultErrorMsg: 'فشل إضافة الإشارة المرجعية للمانجا',
    });
  }

  static async removeFromList({ id }: { id: string }): Promise<object> {
    const fetcher = new Responser();
    return await fetcher.fetchOne(this.formatApi(id), {
      options: { method: 'DELETE', credentials: 'include' },
      defaultErrorMsg: 'فشل إزالة الإشارة المرجعية للمانجا',
    });
  }

  static async updateStatus({
    id,
    status,
  }: {
    id: string;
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
    return await fetcher.fetchOne(this.formatApi(id), {
      options,
      defaultErrorMsg: 'فشل تحديث حالة الإشارة المرجعية للمانجا',
    });
  }
}

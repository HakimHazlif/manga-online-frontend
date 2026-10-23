import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { Bookmark, BookmarkStatus } from '@/types/bookmark.type';
import { Chapter } from '@/types/chapter';
import { Manga } from '@/types/manga';
import { Rating } from '@/types/rating';

export class MangaApiService {
  static API_ROUTE = SERVER_API.MANGA;
  static DEFAULT_ERROR_MSG: string = 'فشل في جلب المانغا';

  static async getAllChapters(managSlug: string) {
    const fetcher = new Responser();

    return await fetcher.fetchOne<Chapter[]>(
      `${this.API_ROUTE}/slug/${managSlug}/all-chapters`,
      { options: { method: 'GET' } },
    );
  }

  static async getChapters({
    mangaSlug,
    sortOrder,
    currentPage,
  }: {
    mangaSlug: string;
    sortOrder: 'ASC' | 'DESC';
    currentPage: number;
  }) {
    const fetcher = new Responser();

    return await fetcher.fetchMany<Chapter>(
      `${this.API_ROUTE}/slug/${mangaSlug}?&sortBy=number&sortOrder=${sortOrder}&page=${currentPage}`,
    );
  }

  static async getPopular(): Promise<Manga[]> {
    const options: RequestInit = {
      method: 'GET',
      cache: 'force-cache',
      next: {
        revalidate: 60 * 60 * 24,
      },
    };

    const fetcher = new Responser();
    const result = await fetcher.fetchMany<Manga>(
      `${this.API_ROUTE}?sortBy=views&limit=10`,
      { options, defaultErrorMsg: this.DEFAULT_ERROR_MSG },
    );

    return result.data;
  }

  static async getBySlug(slug: string): Promise<Manga> {
    const fetcher = new Responser();
    return await fetcher.fetchOne(`${this.API_ROUTE}/slug/${slug}`, {
      defaultErrorMsg: this.DEFAULT_ERROR_MSG,
    });
  }

  static async addToBookmarkList({
    mangaId,
    status = BookmarkStatus.OnHold,
  }: {
    mangaId: number;
    status?: BookmarkStatus;
  }): Promise<Bookmark> {
    const options: RequestInit = {
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify({
        status: status,
      }),
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne(`${this.API_ROUTE}/${mangaId}/bookmarks`, {
      options,
      defaultErrorMsg: 'فشل إضافة الإشارة المرجعية للمانجا',
    });
  }

  static async removeFromBookmarkList({
    mangaId,
  }: {
    mangaId: number;
  }): Promise<object> {
    const fetcher = new Responser();
    return await fetcher.fetchOne(`${this.API_ROUTE}/${mangaId}/bookmarks`, {
      options: { method: 'DELETE', credentials: 'include' },
      defaultErrorMsg: 'فشل إزالة الإشارة المرجعية للمانجا',
    });
  }

  static async updateBookmardStatus({
    mangaId,
    status,
  }: {
    mangaId: number;
    status: BookmarkStatus;
  }): Promise<Bookmark> {
    const options: RequestInit = {
      method: 'PATCH',
      credentials: 'include',
      body: JSON.stringify({
        status: status,
      }),
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne(`${this.API_ROUTE}/${mangaId}/bookmarks`, {
      options,
      defaultErrorMsg: 'فشل تحديث حالة الإشارة المرجعية للمانجا',
    });
  }

  static async addToFavorites({
    mangaId,
  }: {
    mangaId: number;
    status?: BookmarkStatus;
  }): Promise<Bookmark> {
    const options: RequestInit = {
      method: 'POST',
      credentials: 'include',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne(`${this.API_ROUTE}/${mangaId}/favorites`, {
      options,
      defaultErrorMsg: 'فشل إضافة المانجا لقائمة المفضلات',
    });
  }

  static async removeFromFavorits({
    mangaId,
  }: {
    mangaId: number;
  }): Promise<object> {
    const fetcher = new Responser();
    return await fetcher.fetchOne(`${this.API_ROUTE}/${mangaId}/favorites`, {
      options: { method: 'DELETE', credentials: 'include' },
      defaultErrorMsg: 'فشل إزالة المانجا من قائمة المفضلات',
    });
  }

  static async addRating({
    mangaId,
    score,
    byGuest = false,
  }: {
    mangaId: number;
    score: number;
    byGuest?: boolean;
  }): Promise<Rating> {
    const { url, options } = this.refactorRatingApi({
      method: 'POST',
      mangaId,
      score,
      byGuest,
    });

    const fetcher = new Responser();
    return await fetcher.fetchOne(url, {
      options,
      defaultErrorMsg: 'فشل إضافة تقييم للمانجا',
    });
  }

  static async updateRating({
    mangaId,
    score,
    byGuest = false,
  }: {
    mangaId: number;
    score: number;
    byGuest?: boolean;
  }) {
    const { url, options } = this.refactorRatingApi({
      method: 'PATCH',
      mangaId,
      score,
      byGuest,
    });

    const fetcher = new Responser();
    return await fetcher.fetchOne(url, {
      options,
      defaultErrorMsg: 'فشل تحديث تقييم المانجا',
    });
  }

  static async removeRating({
    mangaId,
    byGuest = false,
  }: {
    mangaId: number;
    byGuest?: boolean;
  }) {
    const { url, options } = this.refactorRatingApi({
      method: 'DELETE',
      mangaId,
      byGuest,
    });

    const fetcher = new Responser();
    return await fetcher.fetchOne(url, {
      options,
      defaultErrorMsg: 'فشل تحديث تقييم المانجا',
    });
  }

  private static refactorRatingApi({
    method,
    mangaId,
    byGuest,
  }: {
    method: 'DELETE';
    mangaId: number;
    byGuest?: boolean;
  }): { url: string; options: RequestInit };
  private static refactorRatingApi({
    method,
    mangaId,
    score,
    byGuest,
  }: {
    method: 'POST' | 'PATCH';
    mangaId: number;
    score?: number;
    byGuest?: boolean;
  }): { url: string; options: RequestInit };
  private static refactorRatingApi({
    method = 'POST',
    mangaId,
    score,
    byGuest = false,
  }: {
    method: 'POST' | 'PATCH' | 'DELETE';
    mangaId: number;
    score?: number;
    byGuest?: boolean;
  }): { url: string; options: RequestInit } {
    const baseUrl = `${this.API_ROUTE}/${mangaId}/ratings`;
    let url: string = baseUrl;
    const options: RequestInit = {
      method,
    };

    if (!byGuest) {
      url = baseUrl + '/guest';
      options.credentials = 'include';
    }

    if (method === 'DELETE') {
      url = baseUrl;
    } else {
      options.body = JSON.stringify({
        score,
      });
    }

    return { url, options };
  }
}

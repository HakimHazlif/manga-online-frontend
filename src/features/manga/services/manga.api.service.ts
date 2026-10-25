import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import {
  Bookmark,
  BookmarkStatus,
} from '@/features/bookmark/types/bookmark.type';
import { Chapter } from '@/features/chapter/types/chapter';
import { Manga } from '@/features/manga/types/manga';
import { Rating } from '@/features/rating/types/rating';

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
      `${this.API_ROUTE}/slug/${mangaSlug}?sortBy=number&sortOrder=${sortOrder}&page=${currentPage}`,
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
}

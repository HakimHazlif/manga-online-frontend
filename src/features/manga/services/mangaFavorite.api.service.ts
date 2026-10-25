import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import {
  Favorite,
  FavoritesCount,
  MangaFavorite,
} from '@/features/favorite/types/favorite';

export class MangaFavoriteApiService {
  private static API_ROUTE = SERVER_API.MANGA;
  private static formatApi = (mangaId: string) =>
    `${this.API_ROUTE}/${mangaId}/favorites`;

  static async get(mangaId: string) {
    const options: RequestInit = {
      method: 'GET',
      credentials: 'include',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne<Favorite>(this.formatApi(mangaId), {
      options,
      errorType: 'silent',
      // defaultErrorMsg: 'فشل العثور على إعجاب للمانجا',
    });
  }

  static async getCount(mangaId: string) {
    const options: RequestInit = {
      method: 'GET',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne<FavoritesCount>(
      `${this.formatApi(mangaId)}/count`,
      {
        options,
        errorType: 'silent',
      },
    );
  }

  static async addToList({ id }: { id: string }): Promise<MangaFavorite> {
    const options: RequestInit = {
      method: 'POST',
      credentials: 'include',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne(this.formatApi(id), {
      options,
      defaultErrorMsg: 'فشل إضافة المانجا لقائمة المفضلات',
    });
  }

  static async removeFromList({ id }: { id: string }): Promise<object> {
    const fetcher = new Responser();
    return await fetcher.fetchOne(this.formatApi(id), {
      options: { method: 'DELETE', credentials: 'include' },
      defaultErrorMsg: 'فشل إزالة المانجا من قائمة المفضلات',
    });
  }
}

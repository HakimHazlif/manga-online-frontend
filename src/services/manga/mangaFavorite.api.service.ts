import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { MangaFavorite } from '@/types/favorite';

export class MangaFavoriteApiService {
  private static API_ROUTE = SERVER_API.MANGA;
  private static formatApi = (mangaId: string) =>
    `${this.API_ROUTE}/${mangaId}/favorites`;

  static async addToList({
    mangaId,
  }: {
    mangaId: string;
  }): Promise<MangaFavorite> {
    const options: RequestInit = {
      method: 'POST',
      credentials: 'include',
    };
    const fetcher = new Responser();
    return await fetcher.fetchOne(this.formatApi(mangaId), {
      options,
      defaultErrorMsg: 'فشل إضافة المانجا لقائمة المفضلات',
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
      defaultErrorMsg: 'فشل إزالة المانجا من قائمة المفضلات',
    });
  }
}

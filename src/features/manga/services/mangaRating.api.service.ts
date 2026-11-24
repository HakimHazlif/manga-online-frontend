import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { Rating } from '@/features/rating/types/rating';

export class MangaRatingApiService {
  private static API_ROUTE = SERVER_API.MANGA;

  static async add({
    mangaId,
    score,
    byGuest = false,
  }: {
    mangaId: string;
    score: number;
    byGuest?: boolean;
  }): Promise<Rating> {
    const { url, options } = MangaRatingApiService.refactorApi({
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

  static async update({
    mangaId,
    score,
    byGuest = false,
  }: {
    mangaId: string;
    score: number;
    byGuest?: boolean;
  }) {
    const { url, options } = MangaRatingApiService.refactorApi({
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

  static async remove({
    mangaId,
    byGuest = false,
  }: {
    mangaId: string;
    byGuest?: boolean;
  }) {
    const { url, options } = MangaRatingApiService.refactorApi({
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

  private static refactorApi({
    method,
    mangaId,
    byGuest,
  }: {
    method: 'DELETE';
    mangaId: string;
    byGuest?: boolean;
  }): { url: string; options: RequestInit };
  private static refactorApi({
    method,
    mangaId,
    score,
    byGuest,
  }: {
    method: 'POST' | 'PATCH';
    mangaId: string;
    score?: number;
    byGuest?: boolean;
  }): { url: string; options: RequestInit };
  private static refactorApi({
    method = 'POST',
    mangaId,
    score,
    byGuest = false,
  }: {
    method: 'POST' | 'PATCH' | 'DELETE';
    mangaId: string;
    score?: number;
    byGuest?: boolean;
  }): { url: string; options: RequestInit } {
    const baseUrl = `${MangaRatingApiService.API_ROUTE}/${mangaId}/ratings`;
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

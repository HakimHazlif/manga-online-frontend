import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { Chapter } from '@/features/chapter/types/chapter';
import { MetadataType } from '@/types/Metadata';
import { unstable_cache } from 'next/cache';

export class ChapterApiService {
  static API_ROUTE = SERVER_API.CHAPTERS;
  static DEFAULT_ERROR_MSG: string = 'فشل في جلب الفصل';

  static async getFirst(mangaId: string): Promise<Chapter> {
    const fetcher = new Responser();
    const res = await fetcher.fetchMany<Chapter>(
      `${SERVER_API.CHAPTERS}?mangaId=${mangaId}&sortBy=number&sortOrder=ASC&limit=1`,
      { options: { method: 'GET' } },
    );

    return res.data[0];
  }

  private static async getByMangaAndChapterSlugs({
    chapterSlug,
    mangaSlug,
  }: {
    chapterSlug: string;
    mangaSlug: string;
  }): Promise<Chapter> {
    const options: RequestInit = {
      method: 'GET',
      next: { revalidate: 60 * 30 },
    };

    const fetcher = new Responser();
    return await fetcher.fetchOne(
      `${SERVER_API.CHAPTERS}/slug/${mangaSlug}/chapters/${chapterSlug}`,
      { options },
    );
  }

  static getCachedChapter({
    chapterSlug,
    mangaSlug,
  }: {
    chapterSlug: string;
    mangaSlug: string;
  }): () => Promise<Chapter> {
    return unstable_cache(
      async () => this.getByMangaAndChapterSlugs({ chapterSlug, mangaSlug }),
      [chapterSlug],
      {
        tags: ['chapters'],
        revalidate: 1800,
      },
    );
  }
}

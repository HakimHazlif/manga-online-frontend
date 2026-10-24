import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { Chapter } from '@/types/chapter';
import { MetadataType } from '@/types/Metadata';
import { unstable_cache } from 'next/cache';

export class ChapterApiService {
  static API_ROUTE = SERVER_API.CHAPTERS;
  static DEFAULT_ERROR_MSG: string = 'فشل في جلب الفصل';

  static async getFirst(
    mangaId: string,
  ): Promise<{ data: Chapter[]; pagination: MetadataType }> {
    const fetcher = new Responser();
    return await fetcher.fetchMany<Chapter>(
      `${SERVER_API.CHAPTERS}?mangaId=${mangaId}&number=1&number=0`,
      // TODO: I was using number[in]=01,1
      // Now because I change the number type in database to float
      // If this enpoint failed then add deticted API
      { options: { method: 'GET' } },
    );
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

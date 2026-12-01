import { Responser } from '@/lib/api/fetcher';
import { Chapter } from '@/features/chapter/types/chapter';
import { unstable_cache } from 'next/cache';
import { CHAPTER_APIS } from '../apis/chapter.api';
import { Manga } from '@/features/manga/types/manga';

export class ChapterApiService {
  static DEFAULT_ERROR_MSG: string = 'فشل في جلب الفصل';

  static async getRecent(): Promise<(Chapter & { manga: Manga })[]> {
    const { url, options } = CHAPTER_APIS.getRecent;

    return await new Responser().fetchOne<(Chapter & { manga: Manga })[]>(url, {
      options,
      defaultErrorMsg: 'فشل الحصول على أحدث الفصول',
    });
  }

  static async getFirst(mangaId: string): Promise<Chapter> {
    const fetcher = new Responser();
    const res = await fetcher.fetchMany<Chapter>(
      CHAPTER_APIS.getFirst.url(mangaId),
      { options: CHAPTER_APIS.getFirst.options },
    );

    return res.data[0];
  }

  private static async getBySlugs(slugs: {
    mangaSlug: string;
    chapterSlug: string;
  }): Promise<Chapter> {
    const fetcher = new Responser();
    return await fetcher.fetchOne(CHAPTER_APIS.getBySlugs.url(slugs), {
      options: CHAPTER_APIS.getBySlugs.options,
    });
  }

  static getCachedChapter({
    chapterSlug,
    mangaSlug,
  }: {
    chapterSlug: string;
    mangaSlug: string;
  }): () => Promise<Chapter> {
    return unstable_cache(
      async () => this.getBySlugs({ chapterSlug, mangaSlug }),
      [chapterSlug],
      {
        tags: ['chapters'],
        revalidate: 1800,
      },
    );
  }
}

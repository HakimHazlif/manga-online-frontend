import { API_BASE } from '@/config/api';
import { MANGA_ROUTE } from '@/features/manga/apis/manga.apis';
import { EndpointRequest } from '@/types/endpointRequest';

export const CHAPTER_ROUTE = `${API_BASE}/chapters`;

export const CHAPTER_APIS = {
  getFirst: {
    url: (mangaId: string) =>
      `${CHAPTER_ROUTE}?mangaId=${mangaId}&sortBy=number&sortOrder=ASC&limit=1`,
    options: { method: 'GET' },
  } satisfies EndpointRequest<string>,

  getBySlugs: {
    url: ({
      mangaSlug,
      chapterSlug,
    }: {
      mangaSlug: string;
      chapterSlug: string;
    }) => `${MANGA_ROUTE}/slug/${mangaSlug}/chapters/${chapterSlug}`,
    options: {
      method: 'GET',
      next: { revalidate: 60 * 30 },
    },
  } satisfies EndpointRequest<{ mangaSlug: string; chapterSlug: string }>,

  getRecent: {
    url: `${CHAPTER_ROUTE}?sortBy=createdAt&sortOrder=DESC&limit=5`,
    options: { method: 'GET' },
  } satisfies EndpointRequest,
};

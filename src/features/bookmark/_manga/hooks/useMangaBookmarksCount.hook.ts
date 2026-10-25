import { MangaBookmarkApiService } from '@/features/manga/services/mangaBookmark.api.service';
import { useQuery } from '@tanstack/react-query';

export function useMangaBookmarksCount(mangaId: string) {
  const { data, error, isLoading } = useQuery({
    queryKey: ['bookmark', 'manga', 'count', mangaId],
    queryFn: async () => {
      return await MangaBookmarkApiService.getCount(mangaId);
    },
    enabled: !!mangaId,
  });

  return {
    bookmarksCount: data?.bookmarksCount || 0,
    isLoading,
    error,
  };
}

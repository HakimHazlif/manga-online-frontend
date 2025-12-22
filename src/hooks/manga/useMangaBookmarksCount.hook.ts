import { getMangaBookmarksCount } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';

export function useMangaBookmarksCount(mangaId: number) {
  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaBookmarksCount', mangaId],
    queryFn: () => getMangaBookmarksCount(mangaId),
    enabled: !!mangaId,
  });

  return {
    bookmarksCount: data?.bookmarksCount || 0,
    isLoading,
    error,
  };
}

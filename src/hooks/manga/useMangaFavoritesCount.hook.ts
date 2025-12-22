import { getMangaFavoritesCount } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';

export function useMangaFavoritesCount(mangaId: number) {
  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaFavoritesCount', mangaId],
    queryFn: () => getMangaFavoritesCount(mangaId),
    enabled: !!mangaId,
  });

  return {
    favoritesCount: data?.favoritesCount || 0,
    isLoading,
    error,
  };
}

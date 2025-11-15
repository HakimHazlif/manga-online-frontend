import { getMangaFavoritesCount } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export function useMangaFavoritesCount() {
  const mangaId = Number(useParams().mangaId);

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

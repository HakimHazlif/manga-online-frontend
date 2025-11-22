import { getMangaFavoritesCount } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

export function useMangaFavoritesCount() {
  const searchParams = useSearchParams();
  const mangaId = Number(searchParams.get('mangaId'));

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

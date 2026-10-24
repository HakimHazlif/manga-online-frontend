import { mangaApi } from '@/constants/url';
import { getRequest } from '@/lib/fetchData';
import { FavoritesCount } from '@/types/favorite';
import { useQuery } from '@tanstack/react-query';

export function useMangaFavoritesCount(mangaId: string) {
  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaFavoritesCount', mangaId],
    queryFn: async () => {
      return await getRequest.fetchSingleItemData<FavoritesCount>(
        `${mangaApi}/${mangaId}/favorites/count`,
        {
          errorType: 'silent',
        },
      );
    },
    enabled: !!mangaId,
  });

  return {
    favoritesCount: data?.favoritesCount || 0,
    isLoading,
    error,
  };
}

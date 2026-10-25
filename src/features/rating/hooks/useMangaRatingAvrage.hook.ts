import { mangaApi } from '@/constants/url';
import { getRequest } from '@/lib/fetchData';
import { MangaRating } from '@/features/manga/types/manga';
import { useQuery } from '@tanstack/react-query';

export function useMangaRatingAvrage(mangaId: string) {
  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaRatingAvrage', mangaId],
    queryFn: async () => {
      return await getRequest.fetchSingleItemData<MangaRating>(
        `${mangaApi}/${mangaId}/ratings/avrage`,
        {
          errorType: 'silent',
        },
      );
    },
    enabled: !!mangaId,
  });

  return {
    ratingsAvrage: data as MangaRating,
    isLoading,
    error,
  };
}

'use client';

import { mangaApi } from '@/constants/url';
import { MangaRating } from '@/features/manga/types/manga';
import { Responser } from '@/lib/api/fetcher';
import { useQuery } from '@tanstack/react-query';

export function useMangaRatingAvrage(mangaId: string) {
  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaRatingAvrage', mangaId],
    queryFn: async () => {
      const fetcher = new Responser();
      return await fetcher.fetchOne<MangaRating>(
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

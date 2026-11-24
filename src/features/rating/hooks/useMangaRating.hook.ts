'use client';

import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '../../../hooks/globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { Rating } from '@/features/rating/types/rating';
import { mangaApi } from '@/constants/url';
import { Responser } from '@/lib/api/fetcher';

export function useMangaRating(mangaId: string) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userMangaRating', mangaId],
    queryFn: async () => {
      const fetcher = new Responser();

      return await fetcher.fetchOne<Rating>(
        `${mangaApi}/${mangaId}/ratings${isLoggedUser ? '/guest' : ''}`,
        {
          options: {
            credentials: isLoggedUser ? 'include' : 'omit',
          },
          errorType: 'silent',
        },
      );
    },
    enabled: !!mangaId,
  });

  return { mangaRating: data as Rating, isLoading, error };
}

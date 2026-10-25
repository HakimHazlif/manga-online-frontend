import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '../../../hooks/globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { Rating } from '@/features/rating/types/rating';
import { getRequest } from '@/lib/fetchData';
import { mangaApi } from '@/constants/url';

export function useMangaRating(mangaId: string) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userMangaRating', mangaId],
    queryFn: async () => {
      if (!isLoggedUser) getRequest.includeCredentials();

      return await getRequest.fetchSingleItemData<Rating>(
        `${mangaApi}/${mangaId}/ratings${isLoggedUser ? '/guest' : ''}`,
        {
          errorType: 'silent',
        },
      );
    },
    enabled: !!mangaId,
  });

  return { mangaRating: data as Rating, isLoading, error };
}

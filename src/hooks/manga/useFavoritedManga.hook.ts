import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from '../globalState.hook';
import { useQuery } from '@tanstack/react-query';
import { Favorite } from '@/types/favorite';
import { getRequest } from '@/lib/fetchData';
import { mangaApi } from '@/constants/url';

export function useFavoritedManga(mangaId: string) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userFavoritedManga', mangaId],
    queryFn: async () => {
      return await getRequest
        .includeCredentials()
        .fetchSingleItemData<Favorite>(`${mangaApi}/${mangaId}/favorites`, {
          defaultErrorMsg: 'فشل العثور على إعجاب للمانجا',
        });
    },
    enabled: !!mangaId && isLoggedUser,
    retry: 1,
  });

  return { favoritedManga: data as Favorite, isLoading, error };
}

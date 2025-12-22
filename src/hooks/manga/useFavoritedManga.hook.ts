import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from '../globalState.hook';
import { useQuery } from '@tanstack/react-query';
import { getFavoritedManga } from '@/services/manga.action';
import { Favorite } from '@/types/favorite';

export function useFavoritedManga(mangaId: number) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userFavoritedManga', mangaId],
    queryFn: () => getFavoritedManga(mangaId),
    enabled: !!mangaId && isLoggedUser,
    retry: 1,
  });

  return { favoritedManga: data as Favorite, isLoading, error };
}

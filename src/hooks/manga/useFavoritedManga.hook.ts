import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from '../globalState.hook';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { getFavoritedManga } from '@/services/manga.action';
import { Favorite } from '@/types/favorite';

export function useFavoritedManga() {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const mangaId = Number(useParams().mangaId);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userFavoritedManga', mangaId],
    queryFn: () => getFavoritedManga(mangaId),
    enabled: !!mangaId && isLoggedUser,
  });

  return { favoritedManga: data as Favorite, isLoading, error };
}

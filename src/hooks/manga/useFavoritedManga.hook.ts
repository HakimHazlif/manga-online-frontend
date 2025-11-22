import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from '../globalState.hook';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { getFavoritedManga } from '@/services/manga.action';
import { Favorite } from '@/types/favorite';

export function useFavoritedManga() {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const searchParams = useSearchParams();
  const mangaId = Number(searchParams.get('mangaId'));

  const { data, error, isLoading } = useQuery({
    queryKey: ['userFavoritedManga', mangaId],
    queryFn: () => getFavoritedManga(mangaId),
    enabled: !!mangaId && isLoggedUser,
  });

  return { favoritedManga: data as Favorite, isLoading, error };
}

import { getMangaRating } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useAppSelector } from '../globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { Rating } from '@/types/rating';

export function useMangaRating() {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const searchParams = useSearchParams();
  const mangaId = Number(searchParams.get('mangaId'));

  const { data, error, isLoading } = useQuery({
    queryKey: ['userMangaRating', mangaId],
    queryFn: () =>
      getMangaRating(mangaId, { byGuest: isLoggedUser ? false : true }),
    enabled: !!mangaId,
  });

  return { mangaRating: data as Rating, isLoading, error };
}

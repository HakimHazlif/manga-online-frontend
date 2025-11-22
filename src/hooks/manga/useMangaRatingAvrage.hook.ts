import { getMangeRatingAvrage } from '@/services/manga.action';
import { MangaRating } from '@/types/manga';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

export function useMangaRatingAvrage() {
  const searchParams = useSearchParams();
  const mangaId = Number(searchParams.get('mangaId'));

  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaRatingAvrage', mangaId],
    queryFn: () => getMangeRatingAvrage(mangaId),
    enabled: !!mangaId,
  });

  return {
    ratingsAvrage: data as MangaRating,
    isLoading,
    error,
  };
}

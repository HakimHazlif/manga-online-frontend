import { getMangeRatingAvrage } from '@/services/manga.action';
import { MangaRating } from '@/types/manga';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export function useMangaRatingAvrage() {
  const mangaId = Number(useParams().mangaId);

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

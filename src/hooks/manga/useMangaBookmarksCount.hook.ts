import { getMangaBookmarksCount } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export function useMangaBookmarksCount() {
  const mangaId = Number(useParams().mangaId);

  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaBookmarksCount', mangaId],
    queryFn: () => getMangaBookmarksCount(mangaId),
    enabled: !!mangaId,
  });

  return {
    bookmarksCount: data?.bookmarksCount || 0,
    isLoading,
    error,
  };
}

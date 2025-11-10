import { getBookmarkedManga } from '@/services/manga.action';
import { Bookmark } from '@/types/bookmark.type';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export function useBookmarkedManga() {
  const params = useParams();
  const mangaId = Number(params.mangaId);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userBookmarkedManga', mangaId],
    queryFn: () => getBookmarkedManga(mangaId),
    enabled: !!mangaId,
  });

  return { bookmarkedManga: data as Bookmark, isLoading, error };
}

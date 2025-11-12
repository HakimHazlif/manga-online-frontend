import { getBookmarkedManga } from '@/services/manga.action';
import { Bookmark } from '@/types/bookmark.type';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useAppSelector } from '../globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';

export function useBookmarkedManga() {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const params = useParams();
  const mangaId = Number(params.mangaId);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userBookmarkedManga', mangaId],
    queryFn: () => getBookmarkedManga(mangaId),
    enabled: !!mangaId && isLoggedUser,
  });

  return { bookmarkedManga: data as Bookmark, isLoading, error };
}

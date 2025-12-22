import { getBookmarkedManga } from '@/services/manga.action';
import { Bookmark } from '@/types/bookmark.type';
import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '../globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';

export function useBookmarkedManga(mangaId: number) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userBookmarkedManga', mangaId],
    queryFn: () => getBookmarkedManga(mangaId),
    enabled: !!mangaId && isLoggedUser,
    retry: 1,
  });

  return { bookmarkedManga: data as Bookmark, isLoading, error };
}

import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '../../globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { MangaBookmarkApiService } from '@/services/manga/mangaBookmark.api.service';

export function useBookmarkedManga(mangaId: string) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userBookmarkedManga', mangaId],
    queryFn: async () => {
      return await MangaBookmarkApiService.getList(mangaId);
    },
    enabled: !!mangaId && isLoggedUser,
    retry: 1,
  });

  return { bookmarkedManga: data, isLoading, error };
}

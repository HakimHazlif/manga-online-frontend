import { Bookmark } from '@/types/bookmark.type';
import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '../globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { getRequest } from '@/lib/fetchData';
import { mangaApi } from '@/constants/url';

export function useBookmarkedManga(mangaId: number) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['userBookmarkedManga', mangaId],
    queryFn: async () => {
      return await getRequest
        .includeCredentials()
        .fetchSingleItemData<Bookmark>(`${mangaApi}/${mangaId}/bookmarks`, {
          errorType: 'silent',
        });
    },
    enabled: !!mangaId && isLoggedUser,
    retry: 1,
  });

  return { bookmarkedManga: data as Bookmark, isLoading, error };
}

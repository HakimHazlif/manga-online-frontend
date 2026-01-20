import { mangaApi } from '@/constants/url';
import { getRequest } from '@/lib/fetchData';
import { BookmarksCount } from '@/types/bookmark.type';
import { useQuery } from '@tanstack/react-query';

export function useMangaBookmarksCount(mangaId: number) {
  const { data, error, isLoading } = useQuery({
    queryKey: ['mangaBookmarksCount', mangaId],
    queryFn: async () => {
      return await getRequest.fetchSingleItemData<BookmarksCount>(
        `${mangaApi}/${mangaId}/bookmarks/count`,
        {
          errorType: 'silent',
        },
      );
    },
    enabled: !!mangaId,
  });

  return {
    bookmarksCount: data?.bookmarksCount || 0,
    isLoading,
    error,
  };
}

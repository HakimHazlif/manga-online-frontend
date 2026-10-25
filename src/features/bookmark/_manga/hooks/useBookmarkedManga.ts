import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '../../../../hooks/globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { MangaBookmarkApiService } from '@/features/manga/services/mangaBookmark.api.service';

export function useBookmarkedManga(mangaId: string) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { data, error, isLoading } = useQuery({
    queryKey: ['bookmark', 'manga', mangaId],
    queryFn: async () => {
      return await MangaBookmarkApiService.get(mangaId);
    },
    enabled: !!mangaId && isLoggedUser,
    retry: 1,
  });

  return { bookmark: data, isBooked: !!data?.id, isLoading, error };
}

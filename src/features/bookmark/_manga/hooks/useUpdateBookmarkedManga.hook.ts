import { MangaBookmarkApiService } from '@/features/manga/services/mangaBookmark.api.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useUpdateBookmarkedManga() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: MangaBookmarkApiService.updateStatus,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['bookmark', 'manga', variables.mangaId],
      });
    },
  });

  return { bookmarkedMangaUpdate: mutate, isLoading: isPending, error };
}

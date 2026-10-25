import { bookmarks_errors } from '@/lib/error/errorMsg';
import { MangaApiService } from '@/features/manga/services/manga.api.service';
import { MangaBookmarkApiService } from '@/features/manga/services/mangaBookmark.api.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useRemoveMangaFromBookmarks() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: MangaBookmarkApiService.removeFromList,
    onSuccess: (_, variables) => {
      queryClient.removeQueries({
        queryKey: ['bookmark', 'manga', variables.mangaId],
      });
      queryClient.invalidateQueries({
        queryKey: ['bookmark', 'manga', 'count', variables.mangaId],
      });
      // queryClient.invalidateQueries({
      // });

      toast.success('تم إزالة المانجا بنجاح');
    },
    onError: (error: unknown) => {
      let message = bookmarks_errors.MANGA.DELETE;

      // If it's a native Error
      if (error instanceof Error) {
        message = error.message || bookmarks_errors.MANGA.DELETE;
      }
      toast.error(message);
    },
  });

  return { remove: mutate, isLoading: isPending, error };
}

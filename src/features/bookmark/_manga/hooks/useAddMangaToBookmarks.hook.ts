import { bookmarks_errors } from '@/lib/error/errorMsg';
import { MangaBookmarkApiService } from '@/features/manga/services/mangaBookmark.api.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useAddMangaToBookmarks() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: MangaBookmarkApiService.addToList,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['bookmark', 'manga', variables.mangaId],
      });
      queryClient.invalidateQueries({
        queryKey: ['bookmark', 'manga', 'count', variables.mangaId],
      });

      toast.success('تم إضافة المانجا بنجاح');
    },
    onError: (error: unknown) => {
      let message = bookmarks_errors.MANGA.ADD;

      // If it's a native Error
      if (error instanceof Error) {
        message = error.message || bookmarks_errors.MANGA.ADD;
      }
      toast.error(message);
    },
  });

  return { add: mutate, isLoading: isPending, error };
}

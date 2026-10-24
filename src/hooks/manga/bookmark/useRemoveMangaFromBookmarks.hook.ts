import { MangaApiService } from '@/services/manga/manga.api.service';
import { MangaBookmarkApiService } from '@/services/manga/mangaBookmark.api.service';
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
      let message = 'فشل إزالة الإشارة المرجعية للمانجا';

      // If it's a native Error
      if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    },
  });

  return { removeMangaFromBookmarks: mutate, isLoading: isPending, error };
}

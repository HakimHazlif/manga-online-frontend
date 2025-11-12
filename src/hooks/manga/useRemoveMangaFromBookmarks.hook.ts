import { removeMangaFromBookmarks as removeMangaFromBookmarksApi } from '@/services/manga.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useRemoveMangaFromBookmarks() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: removeMangaFromBookmarksApi,
    onSuccess: (_, variables) => {
      queryClient.removeQueries({
        queryKey: ['userBookmarkedManga', variables.mangaId],
      });
      queryClient.invalidateQueries({
        queryKey: ['mangaBookmarksCount', variables.mangaId],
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

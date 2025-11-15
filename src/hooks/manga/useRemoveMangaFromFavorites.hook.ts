import { removeMangaFromFavorites as removeMangaFromFavoritesApi } from '@/services/manga.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useRemoveMangaFromFavorites() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: removeMangaFromFavoritesApi,
    onSuccess: (_, variables) => {
      queryClient.removeQueries({
        queryKey: ['userFavoritedManga', variables.mangaId],
      });
      queryClient.invalidateQueries({
        queryKey: ['mangaFavoritesCount', variables.mangaId],
      });
      // queryClient.invalidateQueries({
      // });

      toast.success('تم إزالة الإعجاب بالمانجا بنجاح');
    },
    onError: (error: unknown) => {
      let message = 'فشل إزالة الإعجاب بالمانجا';

      // If it's a native Error
      if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    },
  });

  return { removeMangaFromFavorites: mutate, isLoading: isPending, error };
}

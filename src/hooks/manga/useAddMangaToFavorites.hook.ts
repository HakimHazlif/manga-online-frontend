import { addMangaToFavorites as addMangaToFavoritesApi } from '@/services/manga.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useAddMangaToFavorites() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: addMangaToFavoritesApi,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['userFavoritedManga', variables.mangaId],
      });
      queryClient.invalidateQueries({
        queryKey: ['mangaFavoritesCount', variables.mangaId],
      });

      toast.success('تم إضافة إعجاب للمانجا بنجاح');
    },
    onError: (error: unknown) => {
      let message = 'فشل إضافة إعجاب للمانجا';

      // If it's a native Error
      if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    },
  });

  return { addMangaToFavorites: mutate, isLoading: isPending, error };
}

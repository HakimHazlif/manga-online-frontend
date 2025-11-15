import { addMangaRating as addMangaRatingApi } from '@/services/manga.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useAddMangaRating() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: addMangaRatingApi,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['userMangaRating', variables.mangaId],
      });
      // queryClient.invalidateQueries({
      //   queryKey: ['mangaFavoritesCount', variables.mangaId],
      // });

      toast.success('تم إضافة تقييم للمانجا بنجاح');
    },
    onError: (error: unknown) => {
      let message = 'فشل إضافة تقييم للمانجا';

      // If it's a native Error
      if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    },
  });

  return { addMangaRating: mutate, isLoading: isPending, error };
}

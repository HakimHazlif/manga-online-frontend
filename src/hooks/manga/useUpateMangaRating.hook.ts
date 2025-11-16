import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateMangaRating as updateMangaRatingApi } from '@/services/manga.action';
import toast from 'react-hot-toast';

export function useUpdateMangaRating() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: updateMangaRatingApi,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['userMangaRating', variables.mangaId],
      });
      queryClient.invalidateQueries({
        queryKey: ['mangaRatingAvrage', variables.mangaId],
      });

      toast.success('تم تحديث تقييم المانجا بنجاح');
    },
    onError: (error: unknown) => {
      let message = 'فشل تحديث تقييم المانجا';

      // If it's a native Error
      if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    },
  });

  return { updateMangaRating: mutate, isLoading: isPending, error };
}

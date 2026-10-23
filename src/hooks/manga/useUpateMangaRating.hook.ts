import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MangaApiService } from '@/services/manga/manga.api.service';

export function useUpdateMangaRating() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: MangaApiService.updateRating,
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

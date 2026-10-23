import { MangaApiService } from '@/services/manga/manga.api.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useUpdateBookmarkedManga() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: MangaApiService.updateBookmardStatus,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['userBookmarkedManga', variables.mangaId],
      });
    },
  });

  return { bookmarkedMangaUpdate: mutate, isLoading: isPending, error };
}

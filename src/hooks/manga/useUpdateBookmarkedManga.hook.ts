import { updateBookmarkedMangaStatus } from '@/services/manga.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useUpdateBookmarkedManga() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: updateBookmarkedMangaStatus,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['userBookmarkedManga', variables.mangaId],
      });
    },
  });

  return { bookmarkedMangaUpdate: mutate, isLoading: isPending, error };
}

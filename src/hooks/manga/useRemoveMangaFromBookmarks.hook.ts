import { removeMangaFromBookmarks as removeMangaFromBookmarksApi } from '@/services/manga.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useRemoveMangaFromBookmarks() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: removeMangaFromBookmarksApi,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['userBookmarkedManga', variables.mangaId],
      });
    },
  });

  return { removeMangaFromBookmarks: mutate, isLoading: isPending, error };
}

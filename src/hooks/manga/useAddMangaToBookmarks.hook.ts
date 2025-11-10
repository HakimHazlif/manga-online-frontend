import { addMangaToBookmarks as addMangaToBookmarksApi } from '@/services/manga.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useAddMangaToBookmarks() {
  const queryClient = useQueryClient();

  const { mutate, error, isPending } = useMutation({
    mutationFn: addMangaToBookmarksApi,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['userBookmarkedManga', variables.mangaId],
      });
    },
  });

  return { removeMangaFromBookmarks: mutate, isLoading: isPending, error };
}

import { useAppSelector } from '@/hooks/globalState.hook';
import { favorites_errors, FORRBIDEN_MSG } from '@/lib/error/errorMsg';
import { favorite_fulfilled } from '@/lib/fulfilled/successMsg';
import { MangaFavoriteApiService } from '@/services/manga/mangaFavorite.api.service';
import { isLoggedIn } from '@/store/slices/user.slice';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useMangaFavorite(mangaId: string) {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const queryClient = useQueryClient();
  const favoriteQuery = (id: string) => ['favorite', 'manag', id];
  const favoriteCountQuery = (id: string) => ['favorite', 'manag', 'count', id];

  const onSuccess = (
    variables: {
      mangaId: string;
    },
    message: string,
  ) => {
    queryClient.invalidateQueries({
      queryKey: favoriteQuery(variables.mangaId),
    });
    queryClient.invalidateQueries({
      queryKey: favoriteCountQuery(variables.mangaId),
    });

    toast.success(message);
  };

  const onError = (error: unknown, message: string) => {
    // If it's a native Error
    if (error instanceof Error) {
      message = error.message || message;
    }
    toast.error(message);
  };

  const useFavorited = () =>
    useQuery({
      queryKey: favoriteQuery(mangaId),
      queryFn: async () => {
        return await MangaFavoriteApiService.get(mangaId);
      },
      enabled: !!mangaId && isLoggedUser,
      retry: 1,
    });

  const useCount = () =>
    useQuery({
      queryKey: favoriteCountQuery(mangaId),
      queryFn: async () => {
        return await MangaFavoriteApiService.getCount(mangaId);
      },
      enabled: !!mangaId,
    });

  const useAdd = () =>
    useMutation({
      mutationFn: MangaFavoriteApiService.addToList,
      onSuccess: (_, variables) => {
        onSuccess(variables, favorite_fulfilled.MANGA.ADD);
      },
      onError: (error: unknown) => {
        onError(error, favorites_errors.MANGA.ADD);
      },
    });

  const useRemove = () =>
    useMutation({
      mutationFn: MangaFavoriteApiService.removeFromList,
      onSuccess: (_, variables) => {
        onSuccess(variables, favorite_fulfilled.MANGA.DELETE);
      },
      onError: (error: unknown) => {
        onError(error, favorites_errors.MANGA.ADD);
      },
    });

  return {
    useFavorited,
    useAdd,
    useRemove,
    useCount,
  };
}

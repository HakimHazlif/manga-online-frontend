import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from './globalState.hook';
import { useFavoritedManga } from './manga/useFavoritedManga.hook';
import { useAddMangaToFavorites } from './manga/useAddMangaToFavorites.hook';
import { useRemoveMangaFromFavorites } from './manga/useRemoveMangaFromFavorites.hook';
import toast from 'react-hot-toast';

export function useFavorite(mangaId: number) {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { favoritedManga, isLoading } = useFavoritedManga(mangaId);
  const isFavorited: boolean = !!favoritedManga?.id;
  const { addMangaToFavorites, isLoading: isAdding } = useAddMangaToFavorites();
  const { removeMangaFromFavorites, isLoading: isRemoving } =
    useRemoveMangaFromFavorites();

  function onRemoveFromFavorite() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    removeMangaFromFavorites({ mangaId });
  }

  function onAddToFavorite() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    addMangaToFavorites({ mangaId });
  }

  return {
    isActionPending: isAdding || isRemoving,
    isLoading,
    isFavorited,
    onRemoveFromFavorite,
    onAddToFavorite,
  };
}

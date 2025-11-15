'use client';

import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import Spinner from '@/components/ui/loading/Spinner';
import { useAppSelector } from '@/hooks/globalState.hook';
import { useAddMangaToFavorites } from '@/hooks/manga/useAddMangaToFavorites.hook';
import { useFavoritedManga } from '@/hooks/manga/useFavoritedManga.hook';
import { useRemoveMangaFromFavorites } from '@/hooks/manga/useRemoveMangaFromFavorites.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { CiHeart } from 'react-icons/ci';
import { FaHeart } from 'react-icons/fa';

const MangaFavoriteButton = () => {
  const mangaId = Number(useParams().mangaId) as number;
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { favoritedManga, isLoading } = useFavoritedManga();
  const isFavorited: boolean = !!favoritedManga?.id;
  const { addMangaToFavorites, isLoading: isAdding } = useAddMangaToFavorites();
  const { removeMangaFromFavorites, isLoading: isRemoving } =
    useRemoveMangaFromFavorites();

  function handleRemoveBookmarkedManga() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    removeMangaFromFavorites({ mangaId });
  }

  function handleAddBookmarkedManga() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    addMangaToFavorites({ mangaId });
  }

  return (
    <>
      {isFavorited ? (
        <SolidButton
          paddings="px-5"
          className="text-base md:text-lg h-11"
          background="bg-red-500"
          onClick={handleRemoveBookmarkedManga}
        >
          <>
            {isRemoving || isLoading ? (
              <Spinner size={24} color="text-white" />
            ) : (
              <FaHeart size={24} className="text-red-300" />
            )}
            <span>أعجبني</span>
          </>
        </SolidButton>
      ) : (
        <OutlineButton
          paddings="px-5"
          className="text-base md:text-lg h-11"
          onClick={handleAddBookmarkedManga}
        >
          <>
            {isAdding || isLoading ? (
              <Spinner size={24} color="text-white" />
            ) : (
              <CiHeart size={30} />
            )}
            <span>أعجبني</span>
          </>
        </OutlineButton>
      )}
    </>
  );
};

export default MangaFavoriteButton;

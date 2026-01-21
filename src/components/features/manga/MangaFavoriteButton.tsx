'use client';

import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import Spinner from '@/components/ui/loading/Spinner';
import { useFavorite } from '@/hooks/useFavorite';
import { CiHeart } from 'react-icons/ci';
import { FaHeart } from 'react-icons/fa';

const MangaFavoriteButton = ({ mangaId }: { mangaId: number }) => {
  const {
    onAddToFavorite,
    onRemoveFromFavorite,
    isActionPending,
    isLoading,
    isFavorited,
  } = useFavorite(mangaId);

  return (
    <>
      {isFavorited ? (
        <SolidButton
          paddings="xs:px-5 px-2"
          className="w-full flex justify-center text-base md:text-lg h-11"
          background="bg-red-500"
          onClick={onRemoveFromFavorite}
        >
          <>
            {isActionPending || isLoading ? (
              <Spinner size={24} color="text-white" />
            ) : (
              <FaHeart size={24} className="text-red-300" />
            )}
            <span>أعجبني</span>
          </>
        </SolidButton>
      ) : (
        <OutlineButton
          paddings="xs:px-5 px-2"
          className="w-full text-base md:text-lg h-11"
          onClick={onAddToFavorite}
        >
          <>
            {isActionPending || isLoading ? (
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

import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from './globalState.hook';
import { useAddMangaRating } from './manga/useAddMangaRating.hook';
import { useUpdateMangaRating } from './manga/useUpateMangaRating.hook';
import { useMangaRating } from './manga/useMangaRating.hook';
import { Dispatch, SetStateAction, useState } from 'react';

export function useRating(
  mangaId: number,
  onClose: () => void,
): {
  isLoading: boolean;
  rating: number;
  setRating: Dispatch<SetStateAction<number>>;
  handleRating: () => void;
  isRated: boolean;
} {
  const { mangaRating } = useMangaRating(mangaId);

  const [rating, setRating] = useState<number>(mangaRating?.score || 0);

  const isLoggedUser = useAppSelector(isLoggedIn);

  const { addMangaRating, isLoading: isAdding } = useAddMangaRating();
  const { updateMangaRating, isLoading: isUpdating } = useUpdateMangaRating();

  const isRated = !!mangaRating?.id && rating > 0;

  function handleRating() {
    const ratingMutationObj = {
      mangaId,
      score: rating,
      byGuest: isLoggedUser ? false : true,
    };
    const mutationOptions = {
      onSuccess: () => onClose(),
    };

    if (isRated) updateMangaRating(ratingMutationObj, mutationOptions);
    else addMangaRating(ratingMutationObj, mutationOptions);
  }

  return {
    isLoading: isAdding || isUpdating,
    handleRating,
    rating,
    setRating,
    isRated,
  };
}

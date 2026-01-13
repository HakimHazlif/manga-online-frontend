import PopupButtons from '@/components/ui/buttons/PopupButtons';
import Popup from '@/components/ui/containers/Popup';
import Spinner from '@/components/ui/loading/Spinner';
import Rating from '@/components/ui/rating/Rating';
import { useAppSelector } from '@/hooks/globalState.hook';
import { useAddMangaRating } from '@/hooks/manga/useAddMangaRating.hook';
import { useMangaRating } from '@/hooks/manga/useMangaRating.hook';
import { useUpdateMangaRating } from '@/hooks/manga/useUpateMangaRating.hook';
import { useResizeStars } from '@/hooks/useResizeStars';
import { isLoggedIn } from '@/store/slices/user.slice';
import { useState } from 'react';

const RatingPopup = ({
  mangaId,
  onClose,
}: {
  mangaId: number;
  onClose: () => void;
}) => {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { mangaRating } = useMangaRating(mangaId);

  const { addMangaRating, isLoading: isAdding } = useAddMangaRating();
  const { updateMangaRating, isLoading: isUpdating } = useUpdateMangaRating();

  const [rating, setRating] = useState<number>(mangaRating?.score || 0);
  const isRatingActionLoading = isAdding || isUpdating;
  const isRated = mangaRating?.id && rating > 0;

  function handleClickOnRating() {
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

  const starSize = useResizeStars([45, 40, 36]);

  return (
    <Popup>
      <div className="text-center">
        <h2 className="md:text-xl sm:text-lg text-base font-semibold text-white mb-6 capitalize">
          قم {isRated ? 'بتحديث' : 'بإضافة'} تقييم المانجا الآن
        </h2>

        <div className="flex flex-col items-center gap-4">
          <div className="direction-ltr">
            <Rating
              value={rating}
              precision={0.5}
              onChange={setRating}
              size={starSize}
            />
          </div>

          <div className="text-lg font-medium text-white">{rating}/5</div>

          <PopupButtons
            onClick={handleClickOnRating}
            onClose={onClose}
            disabled={isRatingActionLoading}
          >
            {isRatingActionLoading ? (
              <Spinner size={24} color="text-white" />
            ) : isRated ? (
              'حدث تقييمك'
            ) : (
              'أضف تقييمك'
            )}
          </PopupButtons>
        </div>
      </div>
    </Popup>
  );
};

export default RatingPopup;

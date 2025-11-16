'use client';

import PopupButtons from '@/components/ui/buttons/PopupButtons';
import Backdrop from '@/components/ui/containers/Backdrop';
import Popup from '@/components/ui/containers/Popup';
import Heading from '@/components/ui/headings/Heading';
import Spinner from '@/components/ui/loading/Spinner';
import Rating from '@/components/ui/rating/Rating';
import { useAppSelector } from '@/hooks/globalState.hook';
import { useAddMangaRating } from '@/hooks/manga/useAddMangaRating.hook';
import { useMangaRating } from '@/hooks/manga/useMangaRating.hook';
import { useUpdateMangaRating } from '@/hooks/manga/useUpateMangaRating.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { useParams } from 'next/navigation';
import { useState } from 'react';

const UserRating = () => {
  const mangaId = Number(useParams().mangaId);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const isLoggedUser = useAppSelector(isLoggedIn);
  const { mangaRating } = useMangaRating();
  const { addMangaRating, isLoading: isAdding } = useAddMangaRating();
  const { updateMangaRating, isLoading: isUpdating } = useUpdateMangaRating();

  const isRatingActionLoading = isAdding || isUpdating;

  const [rating, setRating] = useState<number>(mangaRating?.score || 0);
  const isRated = mangaRating?.id && rating > 0;

  function handleClosePopup() {
    setIsPopupOpen(false);
  }

  function handleClickOnRating() {
    if (isRated)
      updateMangaRating(
        { mangaId, score: rating, byGuest: isLoggedUser ? false : true },
        {
          onSuccess: () => handleClosePopup(),
        },
      );
    else
      addMangaRating(
        { mangaId, score: rating, byGuest: isLoggedUser ? false : true },
        {
          onSuccess: () => handleClosePopup(),
        },
      );
  }

  return (
    <div>
      <Heading.FourthLevel fontSize="text-sm" className="text-center mb-1.5">
        {rating ? 'تقييمي' : 'أضف تقييمك'}
      </Heading.FourthLevel>

      <button
        className="direction-ltr cursor-pointer"
        onClick={() => setIsPopupOpen((prev) => !prev)}
      >
        <Rating
          value={mangaRating?.score || 0}
          precision={0.5}
          onChange={setRating}
          size={20}
          readOnly
        />
      </button>

      {isPopupOpen && (
        <Backdrop onClose={handleClosePopup}>
          <Popup>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white mb-6 capitalize">
                قم {isRated ? 'بتحديث' : 'بإضافة'} تقييم المانجا الآن
              </h2>

              <div className="flex flex-col items-center gap-4">
                <div className="direction-ltr">
                  <Rating
                    value={rating}
                    precision={0.5}
                    onChange={setRating}
                    size={45}
                  />
                </div>

                <div className="text-lg font-medium text-white">{rating}/5</div>

                <PopupButtons
                  onClick={handleClickOnRating}
                  onClose={handleClosePopup}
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
        </Backdrop>
      )}
    </div>
  );
};

export default UserRating;

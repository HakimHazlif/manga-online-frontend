import PopupButtons from '@/components/ui/buttons/PopupButtons';
import Popup from '@/components/ui/containers/Popup';
import Spinner from '@/components/ui/loading/Spinner';
import Rating from '@/components/ui/rating/Rating';
import { useRating } from '@/features/rating/hooks/useRating';
import { useResizeStars } from '@/hooks/useResizeStars';

const RatingPopup = ({
  mangaId,
  onClose,
}: {
  mangaId: string;
  onClose: () => void;
}) => {
  const { isLoading, handleRating, rating, setRating, isRated } = useRating(
    mangaId,
    onClose,
  );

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
            onClick={handleRating}
            onClose={onClose}
            disabled={isLoading}
          >
            {isLoading ? (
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

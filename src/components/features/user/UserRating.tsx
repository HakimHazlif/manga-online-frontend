'use client';

import Backdrop from '@/components/ui/containers/Backdrop';
import Heading from '@/components/ui/headings/Heading';
import Rating from '@/components/ui/rating/Rating';
import { useMangaRating } from '@/hooks/manga/useMangaRating.hook';
import { useEffect, useRef, useState } from 'react';
import RatingPopup from '../manga/RatingPopup';
import { trimRatingDecimals } from '@/lib/helper';

const UserRating = ({ mangaId }: { mangaId: number }) => {
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);

  const { mangaRating } = useMangaRating(mangaId);
  const [rating, setRating] = useState<number>(mangaRating?.score || 0);

  console.log(mangaRating);
  const isRated = useRef(false);

  useEffect(() => {
    isRated.current = !!mangaRating?.id && rating > 0;
    setRating(mangaRating?.score || 0);
  }, [mangaRating, rating]);

  return (
    <div>
      <Heading.FourthLevel fontSize="text-sm" className="text-center mb-1.5">
        {isRated.current
          ? `تقييمي (${trimRatingDecimals(rating)})`
          : 'أضف تقييمك'}
      </Heading.FourthLevel>

      <button
        className="direction-ltr cursor-pointer"
        onClick={() => setIsPopupOpen((prev) => !prev)}
      >
        <Rating
          value={rating}
          precision={0.5}
          onChange={setRating}
          size={20}
          readOnly
        />
      </button>

      {isPopupOpen && (
        <Backdrop onClose={() => setIsPopupOpen(false)}>
          <RatingPopup
            mangaId={mangaId}
            onClose={() => setIsPopupOpen(false)}
          />
        </Backdrop>
      )}
    </div>
  );
};

export default UserRating;

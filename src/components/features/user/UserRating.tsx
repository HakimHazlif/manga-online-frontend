'use client';

import Backdrop from '@/components/ui/containers/Backdrop';
import Heading from '@/components/ui/headings/Heading';
import Rating from '@/components/ui/rating/Rating';
import { useMangaRating } from '@/hooks/manga/useMangaRating.hook';
import { useState } from 'react';
import RatingPopup from '../manga/RatingPopup';

const UserRating = () => {
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);

  const { mangaRating } = useMangaRating();
  const [rating, setRating] = useState<number>(mangaRating?.score || 0);

  const isRated = mangaRating?.id && rating > 0;

  return (
    <div>
      <Heading.FourthLevel fontSize="text-sm" className="text-center mb-1.5">
        {isRated ? 'تقييمي' : 'أضف تقييمك'}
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
        <Backdrop onClose={() => setIsPopupOpen(false)}>
          <RatingPopup onClose={() => setIsPopupOpen(false)} />
        </Backdrop>
      )}
    </div>
  );
};

export default UserRating;

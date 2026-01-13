'use client';

import Backdrop from '@/components/ui/containers/Backdrop';
import Heading from '@/components/ui/headings/Heading';
import Rating from '@/components/ui/rating/Rating';
import { useMangaRating } from '@/hooks/manga/useMangaRating.hook';
import { useEffect, useState } from 'react';
import RatingPopup from '../manga/RatingPopup';
import { trimRatingDecimals } from '@/lib/helper';
import FlexContainer from '@/components/ui/containers/FlexContainer';

const UserRating = ({ mangaId }: { mangaId: number }) => {
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [isRated, setIsRated] = useState<boolean>(false);
  const [starSize, setStarSize] = useState<number>(20);

  const { mangaRating } = useMangaRating(mangaId);
  const [rating, setRating] = useState<number>(mangaRating?.score || 0);

  useEffect(() => {
    setIsRated(!!mangaRating?.id && rating > 0);
    setRating(mangaRating?.score || 0);
  }, [mangaRating, rating, setRating]);

  useEffect(() => {
    function resizeStars() {
      const width = window.innerWidth;

      if (!width) return;

      if (width > 768) setStarSize(20);
      else setStarSize(18);
    }

    resizeStars();

    window.addEventListener('resize', resizeStars);

    return () => window.removeEventListener('resize', resizeStars);
  }, []);

  return (
    <FlexContainer
      direction="xs:flex-col flex-row"
      gap="gap-2"
      jusifyContent="xs:justify-center justify-start"
    >
      <Heading.FourthLevel
        fontSize="md:text-base text-sm"
        className="text-center"
      >
        {isRated ? `تقييمي (${trimRatingDecimals(rating)})` : 'أضف تقييمك'}
      </Heading.FourthLevel>

      <button
        className="direction-ltr cursor-pointer"
        onClick={() => setIsPopupOpen((prev) => !prev)}
      >
        <Rating
          value={rating}
          precision={0.5}
          onChange={setRating}
          size={starSize}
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
    </FlexContainer>
  );
};

export default UserRating;

'use client';

import Backdrop from '@/components/ui/containers/Backdrop';
import Heading from '@/components/ui/headings/Heading';
import Rating from '@/components/ui/rating/Rating';
import { useMangaRating } from '@/features/rating/hooks/useMangaRating.hook';
import { useEffect, useState } from 'react';
import RatingPopup from '../../rating/components/RatingPopup';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useResizeStars } from '@/hooks/useResizeStars';
import { usePopup } from '@/hooks/usePopup';
import { trimRatingDecimals } from '@/features/rating/types/utils/trimRatingDecimals';

const UserRating = ({ mangaId }: { mangaId: string }) => {
  const { isOpen, onClose, onToggle } = usePopup();

  const { mangaRating } = useMangaRating(mangaId);
  const [isRated, setIsRated] = useState<boolean>(false);
  const [rating, setRating] = useState<number>(mangaRating?.score || 0);

  const starSize = useResizeStars([20, 18, 18]);

  useEffect(() => {
    setIsRated(!!mangaRating?.id && rating > 0);
    setRating(mangaRating?.score || 0);
  }, [mangaRating, rating, setRating]);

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

      <button className="direction-ltr cursor-pointer" onClick={onToggle}>
        <Rating
          value={rating}
          precision={0.5}
          onChange={setRating}
          size={starSize}
          readOnly
        />
      </button>

      {isOpen && (
        <Backdrop onClose={onClose}>
          <RatingPopup mangaId={mangaId} onClose={onClose} />
        </Backdrop>
      )}
    </FlexContainer>
  );
};

export default UserRating;

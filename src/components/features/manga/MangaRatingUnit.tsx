import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { MangaRating } from '@/types/manga';
import { FaStar } from 'react-icons/fa';

const MangaRatingUnit = ({
  rating,
  onlyScore = false,
}: {
  rating: MangaRating;
  onlyScore?: boolean;
}) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <FaStar className="w-5 h-5 text-yellow-400 fill-current" />
      <span className="font-semibold text-shadow-xl  ">{rating.score}</span>
      {!onlyScore && (
        <span className="text-shadow-xl">({formatNumber(rating.count)})</span>
      )}
    </FlexContainer>
  );
};

export default MangaRatingUnit;

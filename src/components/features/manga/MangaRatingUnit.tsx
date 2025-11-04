import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { MangaRating } from '@/types/manga';
import { FaStar } from 'react-icons/fa';

const MangaRatingUnit = ({
  rating,
  iconSize = 20,
  onlyScore = false,
}: {
  rating: MangaRating;
  iconSize?: number;
  onlyScore?: boolean;
}) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <FaStar size={iconSize} className="text-yellow-400 fill-current" />
      <span className="font-semibold text-shadow-xl  ">{rating.score}</span>
      {!onlyScore && rating.count && (
        <span className="text-shadow-xl">({formatNumber(rating.count)})</span>
      )}
    </FlexContainer>
  );
};

export default MangaRatingUnit;

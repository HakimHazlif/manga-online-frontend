import FlexContainer from '@/components/ui/containers/FlexContainer';
import { MangaRating } from '@/types/manga';
import { FaStar } from 'react-icons/fa';

const MangaRatingUnit = ({ rating }: { rating: MangaRating }) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg">
      <FaStar className="w-5 h-5 text-yellow-400 fill-current" />
      <span className="font-semibold text-shadow-xl ">{rating.score}</span>
      <span className="text-shadow-xl">({rating.count})</span>
    </FlexContainer>
  );
};

export default MangaRatingUnit;

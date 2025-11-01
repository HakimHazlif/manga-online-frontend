import FlexContainer from '@/components/ui/containers/FlexContainer';
import { BsBookmarkCheckFill } from 'react-icons/bs';
import { FaHeart, FaRegEye, FaStar } from 'react-icons/fa';

const MangaStats = ({
  rating,
  views,
  bookmarks,
  likes,
}: {
  rating: {
    score: number;
    count: number;
  };
  views: number;
  bookmarks: number;
  likes: number;
}) => {
  return (
    <FlexContainer className="mb-6 text-sm" gap="gap-6">
      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
        <span className="font-semibold text-shadow-xl ">{rating.score}</span>
        <span className="text-shadow-xl">(rating.count)</span>
      </FlexContainer>
      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <FaHeart className="w-4 h-4 text-red-600 fill-current" />
        <span>{(views / 1000).toFixed(1)}k</span>
      </FlexContainer>
      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <BsBookmarkCheckFill className="w-4 h-4 text-amber-600" />
        <span>{(bookmarks / 1000).toFixed(1)}k</span>
      </FlexContainer>
      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <FaRegEye className="w-4 h-4 text-cyan-700 fill-current" />
        <span>{(likes / 1000).toFixed(1)}k</span>
      </FlexContainer>
    </FlexContainer>
  );
};

export default MangaStats;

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
    <FlexContainer className="mb-6 text-base" gap="gap-6" jusifyContent="">
      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <FaStar className="w-5 h-5 text-yellow-400 fill-current" />
        <span className="font-semibold text-shadow-xl ">{rating.score}</span>
        <span className="text-shadow-xl">({rating.count})</span>
      </FlexContainer>

      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <FaHeart className="w-5 h-5 text-red-600 fill-current" />
        <span>{(views / 1000).toFixed(1)}k</span>
      </FlexContainer>

      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <BsBookmarkCheckFill className="w-4.5 h-4.5 text-amber-500" />
        <span>{(bookmarks / 1000).toFixed(1)}k</span>
      </FlexContainer>

      <FlexContainer jusifyContent="" className="text-shadow-lg">
        <FaRegEye className="w-5 h-5 text-cyan-400 fill-current" />
        <span>{(likes / 1000).toFixed(1)}k</span>
      </FlexContainer>
    </FlexContainer>
  );
};

export default MangaStats;

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { FaHeart } from 'react-icons/fa';

const MangaLikesUnit = ({
  likes,
  iconSize = 20,
}: {
  likes: number;
  iconSize?: number;
}) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <FaHeart size={iconSize} className=" text-red-600 fill-current" />
      <span>{formatNumber(likes)}</span>
    </FlexContainer>
  );
};

export default MangaLikesUnit;

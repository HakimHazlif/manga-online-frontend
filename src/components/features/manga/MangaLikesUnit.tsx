import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { FaHeart } from 'react-icons/fa';

const MangaLikesUnit = ({ likes }: { likes: number }) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <FaHeart className="w-5 h-5 text-red-600 fill-current" />
      <span>{formatNumber(likes)}</span>
    </FlexContainer>
  );
};

export default MangaLikesUnit;

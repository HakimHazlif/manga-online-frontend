import FlexContainer from '@/components/ui/containers/FlexContainer';
import { FaHeart } from 'react-icons/fa';

const MangaLikesUnit = ({ likes }: { likes: number }) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg">
      <FaHeart className="w-5 h-5 text-red-600 fill-current" />
      <span>{(likes / 1000).toFixed(1)}k</span>
    </FlexContainer>
  );
};

export default MangaLikesUnit;

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { FaRegEye } from 'react-icons/fa';

const MangaViewsUnit = ({ views }: { views: number }) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <FaRegEye className="w-5 h-5 text-cyan-400 fill-current" />
      <span>{formatNumber(views)}</span>
    </FlexContainer>
  );
};

export default MangaViewsUnit;

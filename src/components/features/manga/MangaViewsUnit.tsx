import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { FaRegEye } from 'react-icons/fa';

const MangaViewsUnit = ({
  views,
  iconSize = 20,
}: {
  views: number;
  iconSize?: number;
}) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <FaRegEye size={iconSize} className=" text-cyan-400 fill-current" />
      <span>{formatNumber(views)}</span>
    </FlexContainer>
  );
};

export default MangaViewsUnit;

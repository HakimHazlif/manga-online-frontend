import FlexContainer from '@/components/ui/containers/FlexContainer';
import { FaRegEye } from 'react-icons/fa';

const MangaViewsUnit = ({ views }: { views: number }) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg">
      <FaRegEye className="w-5 h-5 text-cyan-400 fill-current" />
      <span>{(views / 1000).toFixed(1)}k</span>
    </FlexContainer>
  );
};

export default MangaViewsUnit;

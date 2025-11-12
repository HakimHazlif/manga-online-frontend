import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { CiHeart, CiPlay1 } from 'react-icons/ci';
import MangaBookmarkButton from './MangaBookmarkButton';

const MangaButtons = () => {
  return (
    <FlexContainer jusifyContent="">
      <SolidButton paddings="px-5 py-2" className="text-base md:text-lg">
        <CiPlay1 className="w-6 h-6 md:w-7 md:h-7" />
        <span>ابدأ القراءة</span>
      </SolidButton>

      <MangaBookmarkButton />

      <OutlineButton paddings="px-5 py-1.5" className="text-base md:text-lg">
        <CiHeart className="w-7 h-7 md:w-8 md:h-8" />
        <span>أعجبني</span>
      </OutlineButton>
    </FlexContainer>
  );
};

export default MangaButtons;

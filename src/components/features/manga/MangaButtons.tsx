import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { CiBookmarkPlus, CiHeart, CiPlay1 } from 'react-icons/ci';

const MangaButtons = () => {
  return (
    <FlexContainer jusifyContent="">
      <SolidButton paddings="px-5 py-2" className="text-base md:text-lg">
        <CiPlay1 className="w-6 h-6 md:w-7 md:h-7" />
        <span>ابدأ القراءة</span>
      </SolidButton>

      <OutlineButton paddings="px-5 py-2" className="text-base md:text-lg">
        <CiBookmarkPlus className="w-6 h-6 md:w-7 md:h-7" />
        <span>أضف لمكتبتي</span>
      </OutlineButton>

      <OutlineButton paddings="px-5 py-1.5" className="text-base md:text-lg">
        <CiHeart className="w-7 h-7 md:w-8 md:h-8" />
        <span>أعجبني</span>
      </OutlineButton>
    </FlexContainer>
  );
};

export default MangaButtons;

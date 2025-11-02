import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { CiBookmarkPlus, CiHeart, CiPlay1 } from 'react-icons/ci';

const MangaButtons = () => {
  return (
    <FlexContainer jusifyContent="">
      <SolidButton paddings="px-5 py-2" className="text-lg md:text-xl">
        <CiPlay1 className="w-7 h-7 md:w-8 md:h-8" />
        <span>ابدأ القراءة</span>
      </SolidButton>

      <OutlineButton paddings="px-5 py-2" className="text-lg md:text-xl">
        <CiBookmarkPlus className="w-7 h-7 md:w-8 md:h-8" />
        <span>أضف لمكتبتي</span>
      </OutlineButton>

      <OutlineButton paddings="px-5 py-1.5" className="text-lg md:text-xl ">
        <CiHeart className="w-8 h-8 md:w-9 md:h-9" />
        <span>أعجبني</span>
      </OutlineButton>
    </FlexContainer>
  );
};

export default MangaButtons;

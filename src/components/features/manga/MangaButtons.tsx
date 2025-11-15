import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { CiPlay1 } from 'react-icons/ci';
import MangaBookmarkButton from './MangaBookmarkButton';
import MangaFavoriteButton from './MangaFavoriteButton';

const MangaButtons = () => {
  return (
    <FlexContainer jusifyContent="">
      <SolidButton paddings="px-5" className="h-11 text-base md:text-lg">
        <CiPlay1 className="w-6 h-6 md:w-7 md:h-7" />
        <span>ابدأ القراءة</span>
      </SolidButton>

      <MangaBookmarkButton />

      <MangaFavoriteButton />
    </FlexContainer>
  );
};

export default MangaButtons;

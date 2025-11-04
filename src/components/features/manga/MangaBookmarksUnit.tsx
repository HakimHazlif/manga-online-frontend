import FlexContainer from '@/components/ui/containers/FlexContainer';
import { BsBookmarkCheckFill } from 'react-icons/bs';

const MangaBookmarksUnit = ({ bookmarks }: { bookmarks: number }) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg">
      <BsBookmarkCheckFill className="w-4.5 h-4.5 text-amber-500" />
      <span>{(bookmarks / 1000).toFixed(1)}k</span>
    </FlexContainer>
  );
};

export default MangaBookmarksUnit;

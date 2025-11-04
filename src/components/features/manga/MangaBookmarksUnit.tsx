import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { BsBookmarkCheckFill } from 'react-icons/bs';

const MangaBookmarksUnit = ({ bookmarks }: { bookmarks: number }) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <BsBookmarkCheckFill className="w-4.5 h-4.5 text-amber-500" />
      <span>{formatNumber(bookmarks)}</span>
    </FlexContainer>
  );
};

export default MangaBookmarksUnit;

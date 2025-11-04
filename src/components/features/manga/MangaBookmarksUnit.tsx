import FlexContainer from '@/components/ui/containers/FlexContainer';
import { formatNumber } from '@/lib/helper';
import { BsBookmarkCheckFill } from 'react-icons/bs';

const MangaBookmarksUnit = ({
  bookmarks,
  iconSize = 18,
}: {
  bookmarks: number;
  iconSize?: number;
}) => {
  return (
    <FlexContainer jusifyContent="" className="text-shadow-lg text-color-4">
      <BsBookmarkCheckFill size={iconSize} className=" text-amber-500" />
      <span>{formatNumber(bookmarks)}</span>
    </FlexContainer>
  );
};

export default MangaBookmarksUnit;

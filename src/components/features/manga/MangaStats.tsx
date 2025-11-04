import FlexContainer from '@/components/ui/containers/FlexContainer';
import { MangaRating } from '@/types/manga';
import MangaRatingUnit from './MangaRatingUnit';
import MangaLikesUnit from './MangaLikesUnit';
import MangaBookmarksUnit from './MangaBookmarksUnit';
import MangaViewsUnit from './MangaViewsUnit';

const MangaStats = ({
  rating,
  views,
  bookmarks,
  likes,
}: {
  rating: MangaRating;
  views: number;
  bookmarks: number;
  likes: number;
}) => {
  return (
    <FlexContainer className="mb-6 text-base" gap="gap-6" jusifyContent="">
      <MangaRatingUnit rating={rating} />
      <MangaLikesUnit likes={likes} />
      <MangaBookmarksUnit bookmarks={bookmarks} />
      <MangaViewsUnit views={views} />
    </FlexContainer>
  );
};

export default MangaStats;

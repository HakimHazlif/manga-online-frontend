'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { MangaRating } from '@/types/manga';
import MangaStatUnit from './MangaStatUnit';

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
      <MangaStatUnit.Rating rating={rating} />
      <MangaStatUnit.LikesCount likes={likes} />
      <MangaStatUnit.BookmarksCount bookmarks={bookmarks} />
      <MangaStatUnit.ViewsCount views={views} />
    </FlexContainer>
  );
};

export default MangaStats;

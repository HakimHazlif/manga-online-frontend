'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { MangaRating } from '@/features/manga/types/manga';
import MangaStatUnit from './MangaStatUnit';

const MangaStats = ({
  mangaId,
  rating,
  views,
  bookmarks,
  likes,
}: {
  mangaId: string;
  rating: MangaRating;
  views: number;
  bookmarks: number;
  likes: number;
}) => {
  return (
    <FlexContainer
      className="xs:text-base text-sm"
      gap="xs:gap-x-6 gap-x-2 gap-y-2"
      jusifyContent="xs:justify-start justify-between"
      flexWrap="flex-wrap"
    >
      <MangaStatUnit.Rating rating={rating} mangaId={mangaId} />
      <MangaStatUnit.LikesCount likes={likes} mangaId={mangaId} />
      <MangaStatUnit.BookmarksCount bookmarks={bookmarks} mangaId={mangaId} />
      <MangaStatUnit.ViewsCount views={views} />
    </FlexContainer>
  );
};

export default MangaStats;

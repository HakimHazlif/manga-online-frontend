'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { MangaRating } from '@/types/manga';
import MangaStatUnit from './MangaStatUnit';

const MangaStats = ({
  mangaId,
  rating,
  views,
  bookmarks,
  likes,
}: {
  mangaId: number;
  rating: MangaRating;
  views: number;
  bookmarks: number;
  likes: number;
}) => {
  return (
    <FlexContainer className="mb-6 text-base" gap="gap-6" jusifyContent="">
      <MangaStatUnit.Rating rating={rating} mangaId={mangaId} />
      <MangaStatUnit.LikesCount likes={likes} mangaId={mangaId} />
      <MangaStatUnit.BookmarksCount bookmarks={bookmarks} mangaId={mangaId} />
      <MangaStatUnit.ViewsCount views={views} />
    </FlexContainer>
  );
};

export default MangaStats;

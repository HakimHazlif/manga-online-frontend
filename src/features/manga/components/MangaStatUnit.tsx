'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useFavoriteCountForManga } from '@/features/favorite/_manga/hooks/useFavoriteCountForManga';
import { useMangaRatingAvrage } from '@/features/rating/hooks/useMangaRatingAvrage.hook';
import { MangaRating } from '@/features/manga/types/manga';
import { ReactNode } from 'react';
import { BsBookmarkCheckFill } from 'react-icons/bs';
import { FaHeart, FaRegEye } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa6';
import { trimRatingDecimals } from '@/features/rating/types/utils/trimRatingDecimals';
import { formatMangaStat } from '../utils/formatMangaStat';
import { useMangaBookmark } from '@/features/bookmark/_manga/hooks/useMangaBookmark';
import { useBookmarkCountForManga } from '@/features/bookmark/_manga/hooks/useBookmarkCountForManga';

type StatUnitProps = {
  iconSize?: number;
  fontSize?: string;
};

const MangaStatUnit = ({
  children,
  fontSize = 'text-base',
}: {
  children: ReactNode;
  fontSize?: string;
}) => {
  return (
    <FlexContainer jusifyContent="" className={`${fontSize} text-color-4`}>
      {children}
    </FlexContainer>
  );
};

const ViewsCount = ({
  views,
  iconSize = 20,
  fontSize = 'text-base',
}: StatUnitProps & { views: number }) => {
  return (
    <MangaStatUnit fontSize={fontSize}>
      <FaRegEye size={iconSize} className="text-cyan-400 fill-current" />
      <span>{formatMangaStat(views)}</span>
    </MangaStatUnit>
  );
};

const BookmarksCount = ({
  mangaId,
  bookmarks,
  iconSize = 18,
  fontSize = 'text-base',
}: StatUnitProps & { bookmarks: number; mangaId: string }) => {
  const { bookmarksCount } = useBookmarkCountForManga(mangaId);

  return (
    <MangaStatUnit fontSize={fontSize}>
      <BsBookmarkCheckFill size={iconSize} className="text-amber-500" />
      <span>{formatMangaStat(bookmarksCount || bookmarks)}</span>
    </MangaStatUnit>
  );
};

const LikesCount = ({
  mangaId,
  likes,
  iconSize = 20,
  fontSize = 'text-base',
}: StatUnitProps & { likes: number; mangaId: string }) => {
  const { favoritesCount } = useFavoriteCountForManga(mangaId);

  return (
    <MangaStatUnit fontSize={fontSize}>
      <FaHeart size={iconSize} className=" text-red-600 fill-current" />
      <span>{formatMangaStat(favoritesCount || likes)}</span>
    </MangaStatUnit>
  );
};

const Rating = ({
  mangaId,
  rating,
  iconSize = 22,
  onlyScore = false,
  fontSize = 'text-base',
}: StatUnitProps & {
  rating: MangaRating;
  onlyScore?: boolean;
  mangaId: string;
}) => {
  const { ratingsAvrage } = useMangaRatingAvrage(mangaId);

  return (
    <MangaStatUnit fontSize={fontSize}>
      <FaStar size={iconSize} className="text-yellow-400 fill-current" />
      <span>
        {trimRatingDecimals(
          ratingsAvrage?.ratingAvrage || rating.ratingAvrage || 0,
        )}
      </span>
      {!onlyScore && (
        <span className="text-shadow-xl">
          (
          {formatMangaStat(
            ratingsAvrage?.ratingsCount || rating.ratingsCount || 0,
          )}
          )
        </span>
      )}
    </MangaStatUnit>
  );
};

ViewsCount.displayName = 'ViewsCount';
BookmarksCount.displayName = 'BookmarksCount';
LikesCount.displayName = 'LikesCount';
Rating.displayName = 'Rating';

MangaStatUnit.ViewsCount = ViewsCount;
MangaStatUnit.BookmarksCount = BookmarksCount;
MangaStatUnit.LikesCount = LikesCount;
MangaStatUnit.Rating = Rating;

export default MangaStatUnit;

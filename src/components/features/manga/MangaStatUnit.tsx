'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useMangaBookmarksCount } from '@/hooks/manga/useMangaBookmarksCount.hook';
import { useMangaFavoritesCount } from '@/hooks/manga/useMangaFavoritesCount.hook';
import { formatNumber, trimRatingDecimals } from '@/lib/helper';
import { MangaRating } from '@/types/manga';
import { ReactNode } from 'react';
import { BsBookmarkCheckFill } from 'react-icons/bs';
import { FaHeart, FaRegEye } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa6';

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
      <span>{formatNumber(views)}</span>
    </MangaStatUnit>
  );
};

const BookmarksCount = ({
  bookmarks,
  iconSize = 18,
  fontSize = 'text-base',
}: StatUnitProps & { bookmarks: number }) => {
  const { bookmarksCount } = useMangaBookmarksCount();

  return (
    <MangaStatUnit fontSize={fontSize}>
      <BsBookmarkCheckFill size={iconSize} className="text-amber-500" />
      <span>{formatNumber(bookmarksCount || bookmarks)}</span>
    </MangaStatUnit>
  );
};

const LikesCount = ({
  likes,
  iconSize = 20,
  fontSize = 'text-base',
}: StatUnitProps & { likes: number }) => {
  const { favoritesCount } = useMangaFavoritesCount();
  console.log(favoritesCount);

  return (
    <MangaStatUnit fontSize={fontSize}>
      <FaHeart size={iconSize} className=" text-red-600 fill-current" />
      <span>{formatNumber(favoritesCount || likes)}</span>
    </MangaStatUnit>
  );
};

const Rating = ({
  rating,
  iconSize = 22,
  onlyScore = false,
  fontSize = 'text-base',
}: StatUnitProps & { rating: MangaRating; onlyScore?: boolean }) => {
  return (
    <MangaStatUnit fontSize={fontSize}>
      <FaStar size={iconSize} className="text-yellow-400 fill-current" />
      <span>{trimRatingDecimals(rating.ratingScore)}</span>
      {!onlyScore && rating.ratingsCount && (
        <span className="text-shadow-xl">
          ({formatNumber(rating.ratingsCount)})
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

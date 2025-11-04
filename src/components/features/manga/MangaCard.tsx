import { Manga } from '@/types/manga';
import { getPictureUrlFormat } from '@/lib/helper';
import Image from 'next/image';
import Heading from '@/components/ui/headings/Heading';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import MangaStatUnit from './MangaStatUnit';

const MangaCard = ({ manga }: { manga: Manga }) => {
  const { name, releaseDate, slug } = manga;

  return (
    <div className="md:w-52 sm:w-48 w-44">
      <div
        className="
      relative md:w-52 md:h-72 sm:w-48 sm:h-64 w-44 h-60 overflow-hidden rounded-md"
      >
        <Image
          src={getPictureUrlFormat(slug, 'manga')}
          alt={`${name} cover`}
          fill
          className="object-cover"
        />
      </div>
      <div className="direction-ltr my-1">
        <Heading.ThirdLevel
          fontSize="text-base"
          fontWidth=""
          letterSpacing="leading-tight"
          lineHeight=""
        >
          {name} <span className="text-color-5 text-sm">({releaseDate})</span>
        </Heading.ThirdLevel>
      </div>
      <FlexContainer jusifyContent="justify-between">
        <MangaStatUnit.Rating
          rating={{ score: 9.1 }}
          onlyScore
          iconSize={17}
          fontSize="text-sm"
        />
        <MangaStatUnit.BookmarksCount
          bookmarks={6423354}
          iconSize={15}
          fontSize="text-sm"
        />
        <MangaStatUnit.LikesCount
          likes={466546}
          iconSize={15}
          fontSize="text-sm"
        />
      </FlexContainer>
    </div>
  );
};

export default MangaCard;

import { Manga } from '@/types/manga';
import { getPictureUrlFormat } from '@/lib/helper';
import Image from 'next/image';
import Heading from '@/components/ui/headings/Heading';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import MangaRatingUnit from './MangaRatingUnit';
import MangaBookmarksUnit from './MangaBookmarksUnit';
import MangaLikesUnit from './MangaLikesUnit';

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
      <div className="direction-ltr mt-1">
        <Heading.ThirdLevel
          fontSize="text-base"
          fontWidth=""
          letterSpacing="leading-tight"
          lineHeight=""
        >
          {name}
        </Heading.ThirdLevel>
        <p className="mt-1">{releaseDate}</p>
      </div>
      <FlexContainer>
        <MangaRatingUnit rating={{ score: 9.1 }} onlyScore />
        <MangaBookmarksUnit bookmarks={6423354} />
        <MangaLikesUnit likes={466546} />
      </FlexContainer>
    </div>
  );
};

export default MangaCard;

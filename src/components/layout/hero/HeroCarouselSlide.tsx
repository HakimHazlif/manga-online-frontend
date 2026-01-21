import { Manga } from '@/types/manga';
import { getPictureUrlFormat } from '@/lib/helper';
import Image from 'next/image';
import Link from 'next/link';
import Heading from '@/components/ui/headings/Heading';
import MangaCategories from '@/components/features/manga/MangaCategories';
import Text from '@/components/ui/text/Text';

const HeroCarouselSlide = ({ currentItem }: { currentItem: Manga }) => {
  const { slug, name, otherNames, categories, summary } = currentItem;
  const mangaLink = `manga/${slug}/sub/chapters`;

  return (
    <div>
      <div className="flex xs:flex-row flex-col items-start gap-5 xs:justify-between justify-start w-full transform transition-all duration-700 ease-out">
        <Link
          href={mangaLink}
          className="relative md:w-[236px] md:h-[320px] sm:w-[206.5px] sm:h-[280px] w-[162.25px] h-[220px] rounded-md overflow-hidden"
        >
          <Image
            src={getPictureUrlFormat(slug, 'manga')}
            alt={`${name} cover`}
            fill
            className="object-cover rounded-md"
          />
        </Link>
        <div className="flex-1">
          <Heading.SecondLevel
            fontSize="text-2xl md:text-3xl lg:text-4xl"
            className="mb-2"
          >
            <Link href={mangaLink} data-testid="heading-title">
              {name}
            </Link>
          </Heading.SecondLevel>
          <Text color="text-color-3 dark:text-shadow-lg" className="pb-4">
            {otherNames}
          </Text>

          <MangaCategories categories={categories} />

          <Text
            fontSize="text-sm md:text-base"
            color="text-color-1"
            className="font-medium mb-8 text-shadow-xl max-sm:hidden max-xs:block"
          >
            {summary}
          </Text>
        </div>
      </div>

      <Text
        fontSize="text-sm md:text-base"
        color="text-color-1"
        className="font-medium my-4 text-shadow-xl sm:hidden max-xs:hidden"
      >
        {summary}
      </Text>
    </div>
  );
};

export default HeroCarouselSlide;

import { Manga } from '@/types/manga';
import { getPictureUrlFormat } from '@/lib/helper';
import Image from 'next/image';
import Link from 'next/link';
import Heading from '@/components/ui/headings/Heading';
import MangaCategories from '@/components/features/manga/MangaCategories';

const HeroCarouselSlide = ({ currentItem }: { currentItem: Manga }) => {
  const mangaLink = `manga/${currentItem.slug}/sub/chapters?chapterId=${currentItem.id}`;

  return (
    <div className="flex gap-5 justify-between w-full transform transition-all duration-700 ease-out">
      <Link
        href={mangaLink}
        className="relative w-[236px] h-[320px] rounded-md overflow-hidden"
      >
        <Image
          src={getPictureUrlFormat(currentItem.slug, 'manga')}
          alt={`${currentItem.name} cover`}
          fill
          className="object-cover rounded-md"
        />
      </Link>
      <div className="flex-1">
        <Heading.SecondLevel className="mb-2">
          <Link href={mangaLink} data-testid="heading-title">
            {currentItem.name}
          </Link>
        </Heading.SecondLevel>
        <Heading.ThirdLevel className="mb-2" color="text-color-2">
          {currentItem.otherNames}
        </Heading.ThirdLevel>
        <MangaCategories categories={currentItem.categories} />

        <p className="text-xs md:text-sm font-medium mb-8 text-shadow-xl text-color-1">
          {currentItem.summary}
        </p>
      </div>
    </div>
  );
};

export default HeroCarouselSlide;

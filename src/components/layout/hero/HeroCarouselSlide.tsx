import { Manga } from '@/types/manga';
import { getPictureUrlFormat } from '@/lib/helper';
import Image from 'next/image';
import Link from 'next/link';

const HeroCarouselSlide = ({ currentItem }: { currentItem: Manga }) => {
  return (
    <div className="flex gap-5 transform transition-all duration-700 ease-out">
      <Link
        href={`manga/${currentItem.slug}`}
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
        <h2 className="text-4xl md:text-5xl font-bold mb-2 text-shadow-lg">
          <Link href={`manga/${currentItem.slug}`} data-testid="heading-title">
            {currentItem.name}
          </Link>
        </h2>
        <h3 className="text-sm md:text-base font-semibold mb-2 text-shadow-lg text-gray-800 dark:text-gray-200">
          {currentItem.otherNames}
        </h3>
        <ul className="flex gap-2 flex-wrap mb-5">
          {currentItem.categories?.map((category) => (
            <li
              key={category.id}
              className="text-white py-1 px-1.5 bg-primary-400 rounded-md text-xs hover:bg-primary-500 transform hover:scale-110 transition-all duration-300 cursor-pointer"
            >
              <Link href={`/category/${category.id}`} test->
                {category.name}
              </Link>
            </li>
          ))}
        </ul>

        <p className="text-xs md:text-sm font-medium mb-8 text-shadow-xl text-main-text-color">
          {currentItem.summary}
        </p>
      </div>
    </div>
  );
};

export default HeroCarouselSlide;

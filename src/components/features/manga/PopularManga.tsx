'use client';

import { Manga } from '@/types/manga';
import { useState } from 'react';
import HeaderCover from '../../layout/hero/HeaderCover';
import HeroPagination from '../../layout/hero/HeroPagination';
import HeroCarouselSlide from '../../layout/hero/HeroCarouselSlide';

const PopularManga = ({ manga }: { manga: Manga[] }) => {
  const [currentInext, setCurrentIndex] = useState<number>(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? manga.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % manga.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentItem: Manga = manga[currentInext];

  return (
    <div>
      <HeaderCover
        backdrop={currentItem.slug}
        alt={`${currentItem.name} cover`}
        height="h-[550px]"
      />

      <div className="relative w-full overflow-hidden">
        <div className="relative z-10 flex flex-col items-center h-full text-main-text-color">
          <HeroCarouselSlide currentItem={currentItem} />
        </div>

        <div className="abosulte bottom-8 z-20">
          <HeroPagination
            manga={manga}
            goToPrevious={goToPrevious}
            goToNext={goToNext}
            goToSlide={goToSlide}
            currentInext={currentInext}
          />
        </div>
      </div>
    </div>
  );
};

export default PopularManga;

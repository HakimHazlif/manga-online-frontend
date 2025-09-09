'use client';

import { Manga } from '@/types/manga';
import { useState } from 'react';
import HeaderCover from './HeaderCover';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import Image from 'next/image';
import { getPictureUrlFormat } from '@/utils/getPictureUrlFormat';

const PopularManga = ({ manag }: { manag: Manga[] }) => {
  const [currentInext, setCurrentIndex] = useState<number>(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? manag.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % manag.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentItem: Manga = manag[currentInext];

  return (
    <div>
      <HeaderCover
        backdrop={currentItem.slug}
        alt={`${currentItem.name} cover`}
        height="h-[500px]"
      />

      <div className="relative w-full overflow-hidden">
        <div className="relative z-10 flex flex-col items-center h-full text-main-text-color">
          <div className="flex gap-5 transform transition-all duration-700 ease-out">
            <div className="relative w-[236px] h-[320px] rounded-md overflow-hidden">
              <Image
                src={getPictureUrlFormat(currentItem.slug, 'manga')}
                alt={`${currentItem.name} cover`}
                fill
                className="object-cover rounded-md"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-shadow-lg">
                {currentItem.name}
              </h2>
              <h3>{currentItem.otherNames}</h3>
              <p className="text-xs md:text-sm font-medium mb-8 text-subtext-color">
                {currentItem.summary}
              </p>
            </div>
          </div>
        </div>

        <div className="abosulte bottom-8 z-20">
          <div className="flex items-center justify-between">
            <div className="flex space-x-3 mr-10">
              {manag.map((man, i) => (
                <button
                  key={man.id}
                  onClick={() => goToSlide(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${i === currentInext ? 'bg-main-text-color shadow-lg w-5' : 'bg-subtext-color bg-opacity-50 hover:bg-opacity-80'}`}
                />
              ))}
            </div>

            <div className="flex space-x-3 ml-10">
              <button
                className="p-3 bg-transparent bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 rounded-full duration-300 group"
                onClick={goToNext}
              >
                <IoIosArrowForward className="text-subtext-color group-hover:text-main-text-color" />
              </button>
              <button
                className="p-3 bg-transparent bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 rounded-full duration-300 group"
                onClick={goToPrevious}
              >
                <IoIosArrowBack className="text-subtext-color group-hover:text-main-text-color" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularManga;

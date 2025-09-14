import { Manga } from '@/types/manga';
import DotButton from '../../ui/buttons/DotButton';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import ArrowButton from '../../ui/buttons/ArrowButton';

const HeroPagination = ({
  manga,
  goToPrevious,
  goToNext,
  goToSlide,
  currentInext,
}: {
  manga: Manga[];
  goToPrevious: () => void;
  goToNext: () => void;
  goToSlide: (index: number) => void;
  currentInext: number;
}) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex space-x-3 mr-10">
        {manga.map((man, i) => (
          <DotButton
            key={man.id}
            handleClick={() => goToSlide(i)}
            arrayIndex={i}
            currentIndex={currentInext}
          />
        ))}
      </div>

      <div className="flex space-x-3 ml-10">
        <ArrowButton handleClick={goToPrevious}>
          <IoIosArrowForward className="text-main-text-color" size={22} />
        </ArrowButton>
        <ArrowButton handleClick={goToNext}>
          <IoIosArrowBack className="text-main-text-color" size={22} />
        </ArrowButton>
      </div>
    </div>
  );
};

export default HeroPagination;

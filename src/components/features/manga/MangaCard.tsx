import { Manga } from '@/types/manga';
import { getPictureUrlFormat } from '@/utils/helper';
import Image from 'next/image';

const MangaCard = ({ manga }: { manga: Manga }) => {
  const { name, releaseDate, slug } = manga;

  return (
    <div className="md:w-52 sm:w-48 w-44">
      <div
        className="
      relative md:w-[208px] md:h-[291px] sm:w-[192px] sm:h-[269px] w-[176px] h-[246px]"
      >
        <Image
          src={getPictureUrlFormat(slug, 'manga')}
          alt={`${name} cover`}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex w-full justify-between items-center">
        <h2>{name}</h2>
        <p>{releaseDate}</p>
      </div>
    </div>
  );
};

export default MangaCard;

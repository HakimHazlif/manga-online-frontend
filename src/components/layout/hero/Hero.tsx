import PopularManga from '@/components/features/manga/PopularManga';
import Heading1 from '@/components/ui/headings/Heading1';
import { getPopularManga } from '@/services/manga.action';
import { Manga } from '@/types/manga';

const Hero = async () => {
  const manga: Manga[] = await getPopularManga();

  return (
    <section>
      <Heading1 className="mb-8 drop-shadow-md">العناوين الأكثر شعبية</Heading1>
      <PopularManga manga={manga} />
    </section>
  );
};

export default Hero;

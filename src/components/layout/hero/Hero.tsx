import PopularManga from '@/components/features/manga/PopularManga';
import { getPopularManga } from '@/lib/actions/manga.action';
import { Manga } from '@/types/manga';

const Hero = async () => {
  const manga: Manga[] = await getPopularManga();

  return (
    <section className="padding-x text-main-text-color">
      <h1 className="font-bold text-2xl mb-8">العناوين الأكثر شعبية</h1>
      <PopularManga manga={manga} />
    </section>
  );
};

export default Hero;

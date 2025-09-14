'use client';

import { useSimilarManga } from '@/lib/features/manga/useSimilarManga';
import Spinner from './ui/Spinner';
import CardsSlider from './CardsSlider';
import MangaCard from './MangaCard';

const SimilarManga = ({ mangaId }: { mangaId: number }) => {
  const { similarManga, isLoading } = useSimilarManga(mangaId);

  if (isLoading)
    return (
      <div className="py-20">
        <Spinner />
      </div>
    );

  return (
    <section>
      <CardsSlider title="مانجا مماثلة" emptyChildren={!!similarManga?.length}>
        {similarManga?.map((manga) => (
          <MangaCard manga={manga} key={manga.id} />
        ))}
      </CardsSlider>
    </section>
  );
};

export default SimilarManga;

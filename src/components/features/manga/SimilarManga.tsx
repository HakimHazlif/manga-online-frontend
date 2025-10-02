'use client';

import Spinner from '../../ui/loading/Spinner';
import CardsSlider from '../../ui/containers/CardsSlider';
import MangaCard from './MangaCard';
import { useSimilarManga } from '@/hooks/manga/useSimilarManga.hook';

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

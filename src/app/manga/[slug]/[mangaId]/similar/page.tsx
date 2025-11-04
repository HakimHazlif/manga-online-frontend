'use client';

import MangaCard from '@/components/features/manga/MangaCard';
import CardsSlider from '@/components/ui/containers/CardsSlider';
import { useSimilarManga } from '@/hooks/manga/useSimilarManga.hook';
import { Spinner } from '@radix-ui/themes';
import { useParams } from 'next/navigation';

const MangaSimilarPage = () => {
  const { mangaId } = useParams();
  const { similarManga, isLoading } = useSimilarManga(
    mangaId as unknown as number,
  );

  if (isLoading)
    return (
      <div className="py-20">
        <Spinner />
      </div>
    );

  return (
    <article>
      <CardsSlider title="مانجا مماثلة" emptyChildren={!!similarManga?.length}>
        {similarManga?.map((manga) => (
          <MangaCard manga={manga} key={manga.id} />
        ))}
      </CardsSlider>
    </article>
  );
};

export default MangaSimilarPage;

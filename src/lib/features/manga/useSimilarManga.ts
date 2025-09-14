'use client';

import { getSimilarManga } from '@/lib/actions/manga.action';
import { useQuery } from '@tanstack/react-query';

export const useSimilarManga = (mangaId: number) => {
  const { data: similarManga, isLoading } = useQuery({
    queryKey: ['similarManga'],
    queryFn: () => getSimilarManga(mangaId),
    enabled: !!mangaId,
  });

  return { similarManga, isLoading };
};

'use client';

import { getSimilarManga } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

export const useSimilarManga = () => {
  const searchParams = useSearchParams();
  const mangaId = Number(searchParams.get('mangaId'));

  const { data: similarManga, isLoading } = useQuery({
    queryKey: ['similarManga'],
    queryFn: () => getSimilarManga(mangaId),
    enabled: !!mangaId,
  });

  return { similarManga, isLoading };
};

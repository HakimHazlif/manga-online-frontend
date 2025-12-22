'use client';

import { getSimilarManga } from '@/services/manga.action';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export const useSimilarManga = () => {
  const { slug } = useParams();

  const { data: similarManga, isLoading } = useQuery({
    queryKey: ['similarManga'],
    queryFn: () => getSimilarManga(slug as string),
    enabled: !!slug,
  });

  return { similarManga, isLoading };
};

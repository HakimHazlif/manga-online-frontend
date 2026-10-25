'use client';

import { mangaApi } from '@/constants/url';
import { getRequest } from '@/lib/fetchData';
import { Manga } from '@/features/manga/types/manga';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export const useSimilarManga = () => {
  const { slug } = useParams();

  const { data: similarManga, isLoading } = useQuery({
    queryKey: ['similarManga'],
    queryFn: async () => {
      const mangaRes = await getRequest.fetchMultipleItemsData<Manga[]>(
        `${mangaApi}/slug/${slug}/similar`,
        { defaultErrorMsg: 'فشل في جلب المانغا' },
      );

      return mangaRes.data;
    },
    enabled: !!slug,
  });

  return { similarManga, isLoading };
};

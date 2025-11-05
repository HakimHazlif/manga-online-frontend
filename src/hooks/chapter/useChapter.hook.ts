'use client';

import { getChapterOfManga } from '@/services/chapter.action';
import { useQuery } from '@tanstack/react-query';
import { useParams, useSearchParams } from 'next/navigation';

export const useMangaChapters = () => {
  const mangaId = useParams().mangaId as string;
  const searchParams = useSearchParams();
  const currentPage: number = Number(searchParams.get('page')) || 1;
  const sortOrder: string = searchParams.get('sortOrder') || 'DESC';

  const { data, isLoading } = useQuery({
    queryKey: ['chapter', mangaId, currentPage, sortOrder],
    queryFn: () => getChapterOfManga(Number(mangaId), currentPage, sortOrder),
    enabled: !!mangaId && !isNaN(currentPage),
  });

  return { chapters: data?.data, pagination: data?.pagination, isLoading };
};

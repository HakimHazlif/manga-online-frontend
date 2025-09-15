'use client';

import { getChapterOfManga } from '@/services/chapter.action';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

export const useMangaChapters = (mangaId: number) => {
  const searchParams = useSearchParams();
  const currentPage: number = Number(searchParams.get('page')) || 1;
  const sortOrder: string = searchParams.get('sortOrder') || 'DESC';

  const { data, isLoading } = useQuery({
    queryKey: ['chapter', mangaId, currentPage, sortOrder],
    queryFn: () => getChapterOfManga(mangaId, currentPage, sortOrder),
    enabled: !!mangaId && !isNaN(currentPage),
  });

  return { chapters: data?.data, pagination: data?.pagination, isLoading };
};

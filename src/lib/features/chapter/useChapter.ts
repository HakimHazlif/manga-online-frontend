'use client';

import { getChapterOfManga } from '@/lib/actions/chapter.action';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

export const useChapter = (mangaId: number) => {
  const searchParams = useSearchParams();
  const currentPage: number = Number(searchParams.get('page')) || 1;
  const sortOrder: string = searchParams.get('sortOrder') || 'DESC';

  const { data, isLoading } = useQuery({
    queryKey: ['chapter', mangaId, currentPage, sortOrder],
    queryFn: () => getChapterOfManga(mangaId, currentPage, sortOrder),
    enabled: !!mangaId && !isNaN(currentPage),
  });

  return { chapters: data?.[0], pagination: data?.[1], isLoading };
};

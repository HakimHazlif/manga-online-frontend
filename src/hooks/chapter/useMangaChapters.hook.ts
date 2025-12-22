'use client';

import { getChapterOfManga } from '@/services/chapter.action';
import { useQuery } from '@tanstack/react-query';
import { useParams, useSearchParams } from 'next/navigation';

export const useMangaChapters = () => {
  const { slug } = useParams();
  const searchParams = useSearchParams();

  const currentPage: number = Number(searchParams.get('page')) || 1;
  const sortOrder: string = searchParams.get('sortOrder') || 'DESC';

  const { data, isLoading } = useQuery({
    queryKey: ['chapters', slug, currentPage, sortOrder],
    queryFn: () => getChapterOfManga(slug as string, currentPage, sortOrder),
    enabled: !!slug && !isNaN(currentPage),
  });

  return { chapters: data?.data, pagination: data?.pagination, isLoading };
};

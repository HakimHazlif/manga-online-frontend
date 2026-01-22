'use client';

import { chapterApi } from '@/constants/url';
import { getRequest } from '@/lib/fetchData';
import { Chapter } from '@/types/chapter';
import { useQuery } from '@tanstack/react-query';
import { useParams, useSearchParams } from 'next/navigation';

export const useMangaChapters = () => {
  const { slug } = useParams();
  const searchParams = useSearchParams();

  const currentPage: number = Number(searchParams.get('page')) || 1;
  const sortOrder: string = searchParams.get('sortOrder') || 'DESC';

  const { data, isLoading } = useQuery({
    queryKey: ['chapters', slug, currentPage, sortOrder],
    queryFn: async () => {
      return await getRequest.fetchMultipleItemsData<Chapter[]>(
        `${chapterApi}/mangaSlug/${slug}?&sortBy=number&sortOrder=${sortOrder}&page=${currentPage}`,
      );
    },
    enabled: !!slug && !isNaN(currentPage),
  });

  return { chapters: data?.data, pagination: data?.pagination, isLoading };
};

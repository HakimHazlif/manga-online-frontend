import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ChapterApiService } from '../services/chapter.api.service';

export const MY_CHAPTERS_QUERY_KEY = 'myChapters';

export const useMyChapters = (page: number) => {
  const { id: userId } = useAppSelector(user);

  return useQuery({
    queryKey: [MY_CHAPTERS_QUERY_KEY, userId, page],
    queryFn: () => ChapterApiService.getMine(page),
    enabled: !!userId,
    placeholderData: keepPreviousData,
  });
};

export const useChapterPages = (chapterId: string) =>
  useQuery({
    queryKey: [MY_CHAPTERS_QUERY_KEY, 'pages', chapterId],
    queryFn: () => ChapterApiService.getPages(chapterId),
    // Always edit the latest pages, never a cached order.
    staleTime: 0,
    gcTime: 0,
  });

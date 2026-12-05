import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { MangaApiService } from '../services/manga.api.service';

export const MY_MANGA_QUERY_KEY = 'myManga';

export const useMyManga = (page: number) => {
  const { id: userId } = useAppSelector(user);

  return useQuery({
    queryKey: [MY_MANGA_QUERY_KEY, userId, page],
    queryFn: () => MangaApiService.getByUser(page),
    enabled: !!userId,
    placeholderData: keepPreviousData,
  });
};

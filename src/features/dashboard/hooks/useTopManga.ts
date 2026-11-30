import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_QUERY_KEY } from '../utils/queryKeys';
import { MangaApiService } from '@/features/manga/services/manga.api.service';

export const useTopManga = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY_KEY, 'topManga'],
    queryFn: () => MangaApiService.getPopular(),
    select: (manga) => manga.slice(0, 5),
  });

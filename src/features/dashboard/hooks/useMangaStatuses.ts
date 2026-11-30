import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_QUERY_KEY } from '../utils/queryKeys';
import { MangaApiService } from '@/features/manga/services/manga.api.service';

export const useMangaStatuses = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY_KEY, 'mangaStatuses'],
    queryFn: () => MangaApiService.getStatuses(),
  });

import { DASHBOARD_QUERY_KEY } from '@/features/dashboard/utils/queryKeys';
import { useQuery } from '@tanstack/react-query';
import { PostApiService } from '../services/post.api.service';

export const useRecentPosts = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY_KEY, 'recentPosts'],
    queryFn: () => PostApiService.getRecent(),
  });

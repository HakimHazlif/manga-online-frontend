import { DashboardApiService } from '@/features/dashboard/services/dashboard.api.service';
import { DASHBOARD_QUERY_KEY } from '@/features/dashboard/utils/queryKeys';
import { useQuery } from '@tanstack/react-query';

export const useRecentComments = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY_KEY, 'recentComments'],
    queryFn: () => DashboardApiService.getRecentComments(),
  });

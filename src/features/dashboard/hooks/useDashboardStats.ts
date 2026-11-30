import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_QUERY_KEY } from '../utils/queryKeys';
import { DashboardApiService } from '../services/dashboard.api.service';

export const useDashboardStats = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY_KEY, 'stats'],
    queryFn: () => DashboardApiService.getStats(),
  });

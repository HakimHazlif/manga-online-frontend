import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_QUERY_KEY, GROWTH_MONTHS } from '../utils/queryKeys';
import { DashboardApiService } from '../services/dashboard.api.service';

export const useContentGrowth = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY_KEY, 'growth', GROWTH_MONTHS],
    queryFn: () => DashboardApiService.getGrowth(GROWTH_MONTHS),
  });

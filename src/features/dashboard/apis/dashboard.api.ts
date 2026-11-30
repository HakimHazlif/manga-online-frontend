import { API_BASE } from '@/config/api';
import { EndpointRequest } from '@/types/endpointRequest';

export const DASHBOARD_ROUTE = `${API_BASE}/dashboard`;

export const DASHBOARD_API = {
  getStats: {
    url: `${DASHBOARD_ROUTE}/stats`,
    options: { method: 'GET', credentials: 'include' },
  } satisfies EndpointRequest,

  getGrowth: {
    url: (months: number) => `${DASHBOARD_ROUTE}/growth?months=${months}`,
    options: { method: 'GET', credentials: 'include' },
  } satisfies EndpointRequest<number>,

  getRecentChapters: {
    url: (limit: number) => `${DASHBOARD_ROUTE}/recent-chapters?limit=${limit}`,
    options: { method: 'GET', credentials: 'include' },
  } satisfies EndpointRequest<number>,
};

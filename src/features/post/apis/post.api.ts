import { API_BASE } from '@/config/api';
import { EndpointRequest } from '@/types/endpointRequest';

export const POST_ROUTE = `${API_BASE}/posts`;

export const POST_API = {
  getRecent: {
    url: (limit: number) =>
      `${POST_ROUTE}?sortBy=createdAt&sortOrder=DESC&limit=${limit}`,
    options: { method: 'GET', credentials: 'include' },
  } satisfies EndpointRequest<number>,
};

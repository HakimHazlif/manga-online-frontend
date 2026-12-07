import { API_BASE } from '@/config/api';
import { EndpointRequest } from '@/types/endpointRequest';

export const COMICTYPE_ROUTE = `${API_BASE}/comictypes`;

export const COMICTYPE_API = {
  // The backend caps `limit` at 100; there are only a few comic types.
  getAll: {
    url: `${COMICTYPE_ROUTE}?limit=100&sortBy=label&sortOrder=ASC`,
    options: { method: 'GET' },
  } satisfies EndpointRequest,
};

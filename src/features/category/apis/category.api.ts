import { API_BASE } from '@/config/api';
import { EndpointRequest } from '@/types/endpointRequest';
import { CreateCategoryBody } from '../types/category';

export const CATEGORY_ROUTE = `${API_BASE}/categories`;

export const CATEGORY_API = {
  // The backend caps `limit` at 100.
  getAll: {
    url: `${CATEGORY_ROUTE}?limit=100&sortBy=name&sortOrder=ASC`,
    options: { method: 'GET' },
  } satisfies EndpointRequest,

  // Needs the `add_category` permission.
  create: {
    url: CATEGORY_ROUTE,
    options: (body: CreateCategoryBody) => ({
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<never, CreateCategoryBody>,
};

import { API_BASE } from '@/config/api';
import { EndpointRequest } from '@/types/endpointRequest';
import { CreateCategoryBody, UpdateCategoryBody } from '../types/category';

export const CATEGORY_ROUTE = `${API_BASE}/categories`;

export const CATEGORY_API = {
  // The backend caps `limit` at 100.
  getAll: {
    url: `${CATEGORY_ROUTE}?limit=100&sortBy=name&sortOrder=ASC`,
    options: { method: 'GET' },
  } satisfies EndpointRequest,

  // Needs the `manage_categories` permission.
  getManaged: {
    url: (page: number) =>
      `${CATEGORY_ROUTE}/manage?page=${page}&sortBy=name&sortOrder=ASC`,
    options: { method: 'GET', credentials: 'include' },
  } satisfies EndpointRequest<number>,

  // Needs the `add_category` permission.
  create: {
    url: CATEGORY_ROUTE,
    options: (body: CreateCategoryBody) => ({
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<never, CreateCategoryBody>,

  // Needs the `edit_category` permission.
  update: {
    url: (id: string) => `${CATEGORY_ROUTE}/${id}`,
    options: (body: UpdateCategoryBody) => ({
      method: 'PATCH',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<string, UpdateCategoryBody>,

  // Needs the `delete_category` permission. Refused (409) while manga use it.
  delete: {
    url: (id: string) => `${CATEGORY_ROUTE}/${id}`,
    options: { method: 'DELETE', credentials: 'include' },
  } satisfies EndpointRequest<string>,
};

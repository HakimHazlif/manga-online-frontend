import { SERVER_API } from '@/config/api';

type RefreshResult = 'ok' | 'expired' | 'error';

type FetchResult<T> = {
  res: Response;
  json: T | null;
};

let refreshPromise: Promise<RefreshResult> | null = null;

async function tryRefresh(): Promise<RefreshResult> {
  try {
    const res = await fetch(SERVER_API.AUTH.REFRESH, {
      method: 'POST',
      credentials: 'include',
    });

    if (res.ok) return 'ok';
    if (res.status === 401) return 'expired';

    return 'error';
  } catch {
    return 'error';
  }
}

function refreshOnce(): Promise<RefreshResult> {
  if (!refreshPromise) {
    refreshPromise = tryRefresh().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

async function parseResponse<T>(res: Response): Promise<T | null> {
  if (
    res.status === 204 ||
    !res.headers.get('content-type')?.includes('application/json')
  ) {
    return null;
  }

  try {
    return (await res.json()) as T;
  } catch {
    console.warn('Failed to parse JSON response');
    return null;
  }
}

async function sendRequest<T>(
  url: string,
  options: RequestInit,
): Promise<FetchResult<T>> {
  const res = await fetch(url, options);
  const json = await parseResponse<T>(res);

  return { res, json };
}

export async function fetchWithAuth<T>(
  url: string,
  options: RequestInit = {},
): Promise<FetchResult<T>> {
  const result = await sendRequest<T>(url, options);

  if (result.res.status !== 401) {
    return result;
  }

  const refreshResult = await refreshOnce();

  if (refreshResult === 'expired') {
    // TODO: Clear the user state.
    return result;
  }

  if (refreshResult === 'error') {
    return result;
  }

  // Retry the original request once.
  return sendRequest<T>(url, options);
}

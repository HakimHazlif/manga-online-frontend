import { notFound } from 'next/navigation';

export async function fetchData<T>(
  url: string,
  options: RequestInit = {},
  defaultErrorMsg?: string,
  useNotFound: boolean = false,
): Promise<T> {
  try {
    const res = await fetch(url, options);

    const data = await res.json();

    if (data.status === 'fail') {
      if (useNotFound) notFound();
      else throw new Error(data.message);
    }

    return data.data as T;
  } catch (err) {
    if (useNotFound) notFound();
    else throw new Error((err as Error)?.message || defaultErrorMsg);
  }
}

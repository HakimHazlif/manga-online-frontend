import { MetadataType } from '@/types/Metadata';
import { notFound } from 'next/navigation';

export async function fetchData<T>({
  url,
  options = {},
  defaultErrorMsg = 'ثمة خطأ وقع',
  useNotFound = false,
  getPagination = false,
}: {
  url: string;
  options?: RequestInit;
  defaultErrorMsg?: string;
  useNotFound?: boolean;
  getPagination?: boolean;
}): Promise<T | { data: T; pagination: MetadataType }> {
  try {
    const res = await fetch(url, options);

    const data = await res.json();

    if (data.status === 'fail' || data.status === 'error') {
      if (useNotFound) notFound();
      else throw new Error(data.message);
    }

    if (getPagination)
      return {
        data: data.data as T,
        pagination: data.metadata as MetadataType,
      };

    return data.data as T;
  } catch (err) {
    if (useNotFound) notFound();
    else throw new Error((err as Error)?.message || defaultErrorMsg);
  }
}

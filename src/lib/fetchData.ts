import { notFound } from 'next/navigation';
import {
  DeleteRequest,
  GetRequest,
  PatchRequest,
  PostRequest,
} from './fetcher';
import { MetadataType } from '@/types/Metadata';

const getRequest = new GetRequest();
const postRequest = new PostRequest();
const patchRequest = new PatchRequest();
const deleteRequest = new DeleteRequest();

export { getRequest, patchRequest, postRequest, deleteRequest };

export async function deleteItemQuery({
  url,
  options = {},
  defaultErrorMsg = 'ثمة خطأ وقع',
}: {
  url: string;
  options?: RequestInit;
  defaultErrorMsg?: string;
}): Promise<object> {
  try {
    const res = await fetch(url, options);

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message);
    }

    return {};
  } catch (err) {
    throw new Error((err as Error)?.message || defaultErrorMsg);
  }
}

export async function fetchSingleItemData<T>({
  url,
  options = {},
  defaultErrorMsg = 'ثمة خطأ وقع',
  useNotFound = false,
}: {
  url: string;
  options?: RequestInit;
  defaultErrorMsg?: string;
  useNotFound?: boolean;
}): Promise<T> {
  try {
    const res = await fetch(url, options);

    if (res.status === 204) return {} as T;

    const data = await res.json();

    if (data.status === 'fail' || data.status === 'error') {
      if (useNotFound) notFound();
      else throw new Error(data.message);
    }

    return data.data as T;
  } catch (err) {
    if (useNotFound) notFound();
    else throw new Error((err as Error)?.message || defaultErrorMsg);
  }
}

export async function fetchMultipleItemsData<T>({
  url,
  options = {},
  defaultErrorMsg = 'ثمة خطأ وقع',
  useNotFound = false,
}: {
  url: string;
  options?: RequestInit;
  defaultErrorMsg?: string;
  useNotFound?: boolean;
}): Promise<{ data: T; pagination: MetadataType }> {
  try {
    const res = await fetch(url, options);

    const data = await res.json();

    if (data.status === 'fail' || data.status === 'error') {
      if (useNotFound) notFound();
      else throw new Error(data.message);
    }

    return {
      data: data.data as T,
      pagination: data.metadata as MetadataType,
    };
  } catch (err) {
    if (useNotFound) notFound();
    else throw new Error((err as Error)?.message || defaultErrorMsg);
  }
}

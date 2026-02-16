import { ApiResponse, ErrorsTypes, FetchArguments } from '@/types/fetcher';
import { MetadataType } from '@/types/Metadata';
import { notFound } from 'next/navigation';

export class Fetcher {
  private defaultOptions: RequestInit = {};

  constructor(private options: RequestInit) {
    this.options = options;
    this.defaultOptions = options;
  }

  public setRequestOptions(options: RequestInit): Fetcher {
    this.options = options;
    return this;
  }

  public includeCredentials(): Fetcher {
    this.options = {
      ...this.options,
      credentials: 'include',
    };

    return this;
  }

  public setBody(body: BodyInit): Fetcher {
    this.options = {
      ...this.options,
      body,
    };

    if (body instanceof FormData) this.options.headers = {};

    return this;
  }

  public async fetchSingleItemData<T>(
    url: string,
    { defaultErrorMsg, errorType }: FetchArguments = {
      defaultErrorMsg: 'ثمة خطأ وقع',
      errorType: 'default',
    },
  ): Promise<T> {
    const data = await this.fetchData({
      url,
      defaultErrorMsg,
      errorType,
      isSingleData: true,
    });

    return data.data as T;
  }

  public async fetchMultipleItemsData<T>(
    url: string,
    { defaultErrorMsg, errorType }: FetchArguments = {
      defaultErrorMsg: 'ثمة خطأ وقع',
      errorType: 'default',
    },
  ): Promise<{ data: T; pagination: MetadataType }> {
    const data = await this.fetchData<T>({
      url,
      defaultErrorMsg,
      errorType,
      isSingleData: false,
    });

    if (!data?.metadata)
      this.handleError(
        'default',
        'يبدو أنك تستخدم الطلب الخطأ. لا وجود لمعلومات "ترقيم الصفحات" في هذه الاستجابة',
      );

    return {
      data: data.data,
      pagination: data.metadata,
    };
  }

  protected async fetchData<T>({
    url,
    defaultErrorMsg = 'ثمة خطأ وقع',
    errorType = 'default',
    isSingleData = false,
  }: FetchArguments & { url: string; isSingleData?: boolean }): Promise<
    ApiResponse<T>
  > {
    try {
      const res = await fetch(url, this.options);

      if (res.status === 204) {
        return this.sendEmptyResponse(isSingleData, 'success');
      }

      const result: ApiResponse<T> = await res.json();

      if (!res.ok || result.status === 'fail' || result.status === 'error') {
        if (errorType === 'silent')
          return this.sendEmptyResponse(isSingleData, result.status || 'fail');
        else
          this.handleError(
            errorType ?? 'default',
            result.message || defaultErrorMsg,
          );
      }
      // Clears the credentials property or any kind of options setting after each request to prevent it from leaking into subsequent calls on the same instance.
      this.setRequestOptions(this.defaultOptions);

      return result;
    } catch (err) {
      if (errorType === 'silent')
        return this.sendEmptyResponse(isSingleData, 'error');

      this.handleError(errorType ?? 'default', defaultErrorMsg, err);
    }
  }

  protected sendEmptyResponse<T>(
    isSingleData: boolean,
    status: 'success' | 'fail' | 'error',
  ): { status: 'success' | 'fail' | 'error'; data: T } {
    return {
      status,
      data: (isSingleData ? {} : []) as T,
    };
  }

  private handleError(
    errorType: ErrorsTypes,
    defaultErrorMsg: string,
    catchError?: unknown | Error,
  ): never {
    if (errorType === 'notFound/Next') notFound();

    if (catchError instanceof Error) throw new Error(catchError.message);
    throw new Error(defaultErrorMsg);
  }
}

export class GetRequest extends Fetcher {
  constructor() {
    super({
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

export class PostRequest extends Fetcher {
  constructor() {
    super({
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

export class PatchRequest extends Fetcher {
  constructor() {
    super({
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

export class DeleteRequest extends Fetcher {
  constructor() {
    super({
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

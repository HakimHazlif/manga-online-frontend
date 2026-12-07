import { ClientResponser } from '@/lib/api/clientResponse';
import { COMICTYPE_API } from '../apis/comictype.api';
import { Comictype } from '../types/comictype';

export class ComictypeApiService {
  static async getAll(): Promise<Comictype[]> {
    const { url, options } = COMICTYPE_API.getAll;

    const { data } = await new ClientResponser().fetchMany<Comictype>(url, {
      options,
      defaultErrorMsg: 'فشل الحصول على أنواع المانجا',
    });

    return data;
  }
}

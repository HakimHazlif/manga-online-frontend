import { ClientResponser } from '@/lib/api/clientResponse';
import { Category, CreateCategoryBody } from '../types/category';
import { CATEGORY_API } from '../apis/category.api';

export class CategoryApiService {
  static async getAll(): Promise<Category[]> {
    const { url, options } = CATEGORY_API.getAll;

    const { data } = await new ClientResponser().fetchMany<Category>(url, {
      options,
      defaultErrorMsg: 'فشل الحصول على التصنيفات',
    });

    return data;
  }

  static create(body: CreateCategoryBody) {
    const { url, options } = CATEGORY_API.create;

    return new ClientResponser().fetchOne<Category>(url, {
      options: options(body),
      defaultErrorMsg: 'فشل إضافة التصنيف',
    });
  }
}

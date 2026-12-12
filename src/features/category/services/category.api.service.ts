import { ClientResponser } from '@/lib/api/clientResponse';
import {
  Category,
  CreateCategoryBody,
  ManagedCategory,
  UpdateCategoryBody,
} from '../types/category';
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

  static getManaged(page: number) {
    const { url, options } = CATEGORY_API.getManaged;

    return new ClientResponser().fetchMany<ManagedCategory>(url(page), {
      options,
      defaultErrorMsg: 'فشل الحصول على التصنيفات',
    });
  }

  static create(body: CreateCategoryBody) {
    const { url, options } = CATEGORY_API.create;

    return new ClientResponser().fetchOne<Category>(url, {
      options: options(body),
      defaultErrorMsg: 'فشل إضافة التصنيف',
    });
  }

  static update(id: string, body: UpdateCategoryBody) {
    const { url, options } = CATEGORY_API.update;

    return new ClientResponser().fetchOne<Category>(url(id), {
      options: options(body),
      defaultErrorMsg: 'فشل تعديل التصنيف',
    });
  }

  static async delete(id: string): Promise<void> {
    const { url, options } = CATEGORY_API.delete;

    await new ClientResponser().fetchOne(url(id), {
      options,
      defaultErrorMsg: 'فشل حذف التصنيف',
    });
  }
}

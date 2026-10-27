import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { UserResponse } from '@/features/user/utils/userResponse.class';
import { BioFormData } from '@/features/user/schemas/bioSchema';
import { UserData } from '@/features/user/types/user';
import { ThemeStatus } from '@/features/user/enums/user.enum';
import { createAsyncThunk } from '@reduxjs/toolkit';

const URL_API = `${process.env.SERVER_API_BASE}/users`;

interface UpdateUserData {
  // username?: string;
  bio?: string;
  theme?: ThemeStatus;
  notify?: number;
}

export class UserApiService {
  static API_ROUTE = `${SERVER_API}/users`;

  static getMe = createAsyncThunk(
    'user/get-user',
    async (_, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل الحصول على بيانات المستخدم';

      try {
        const fetcher = new Responser();
        const options: RequestInit = {
          method: 'GET',
          credentials: 'include',
        };
        const result = await fetcher.fetchOne<UserData>(`${URL_API}/me`, {
          options,
          defaultErrorMsg,
        });

        return new UserResponse(result).toPlainObject();
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static updateAvatar = createAsyncThunk(
    'user/update-avatar',
    async (avatar: File, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل تحديث صورة المستخدم';

      try {
        if (!avatar) return rejectWithValue('لم تقم برفع أي صورة بعد');

        const fetcher = new Responser();

        const formData = new FormData();
        formData.append('avatar', avatar);

        const options: RequestInit = {
          method: 'PATCH',
          body: formData,
          credentials: 'include',
        };

        const result = await fetcher.fetchOne<UserData>(
          `${URL_API}/me/update`,
          {
            options,
            defaultErrorMsg,
          },
        );

        return new UserResponse(result).toPlainObject();
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static updateUserData = createAsyncThunk(
    'user/update-user',
    async (updatedUser: UpdateUserData & BioFormData, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل تحديث بيانات الحساب';

      try {
        if (Object.values(updatedUser).length < 0)
          return rejectWithValue('لم تمرر أي بيانات لتحديثها بعد');

        const fetcher = new Responser();
        const options: RequestInit = {
          method: 'PATCH',
          body: JSON.stringify(updatedUser),
          credentials: 'include',
        };

        const result = await fetcher.fetchOne<UserData>(
          `${URL_API}/me/update`,
          {
            options,
            defaultErrorMsg,
          },
        );

        return new UserResponse(result).toPlainObject();
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );
}

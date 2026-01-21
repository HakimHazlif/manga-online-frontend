'use client';

import { ThemeStatus } from '@/types/user.enum';
import { UserResponse } from '@/lib/userResponse.class';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { BioFormData } from '@/schemas/bioSchema';
import { getRequest, patchRequest } from '@/lib/fetchData';
import { UserData } from '@/types/user';

const URL_API = `${process.env.API_URL_BASE}/users`;

interface UpdateUserData {
  // username?: string;
  bio?: string;
  theme?: ThemeStatus;
  notify?: number;
}

export const getMe = createAsyncThunk(
  'user/get-user',
  async (_, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل الحصول على بيانات المستخدم';

    try {
      const result = await getRequest
        .includeCredentials()
        .fetchSingleItemData<UserData>(`${URL_API}/me`, { defaultErrorMsg });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const updateAvatar = createAsyncThunk(
  'user/update-avatar',
  async (avatar: File, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل تحديث صورة المستخدم';

    try {
      if (!avatar) return rejectWithValue('لم تقم برفع أي صورة بعد');

      const formData = new FormData();
      formData.append('avatar', avatar);

      const result = await patchRequest
        .includeCredentials()
        .setBody(formData)
        .fetchSingleItemData<UserData>(`${URL_API}/me/update`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const updateUserData = createAsyncThunk(
  'user/update-user',
  async (updatedUser: UpdateUserData & BioFormData, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل تحديث بيانات الحساب';

    try {
      if (Object.values(updatedUser).length < 0)
        return rejectWithValue('لم تمرر أي بيانات لتحديثها بعد');

      const result = await patchRequest
        .includeCredentials()
        .setBody(JSON.stringify(updatedUser))
        .fetchSingleItemData<UserData>(`${URL_API}/me/update`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

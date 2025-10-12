'use client';

import { ThemeStatus } from '@/types/user.enum';
import { UserResponse } from '@/lib/userResponse.class';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { bioFormData } from '@/schemas/bioSchema';

const URL_API = process.env.API_URL_BASE;

interface UpdateUserData {
  // username?: string;
  bio?: string;
  theme?: ThemeStatus;
  notify?: number;
}

export const getMe = createAsyncThunk(
  'user/get-user',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/users/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message);

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const updateAvatar = createAsyncThunk(
  'user/update-avatar',
  async (avatar: File, { rejectWithValue }) => {
    try {
      if (!avatar) return rejectWithValue('لم تقم برفع أي صورة بعد');

      const formData = new FormData();
      formData.append('avatar', avatar);

      const res = await fetch(`${URL_API}/users/me/update`, {
        method: 'PATCH',
        body: formData,
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data.message);

      return new UserResponse(data.data).toPlainObject();
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || 'فشل تحديث بيانات الحساب',
      );
    }
  },
);

export const updateUserData = createAsyncThunk(
  'user/update-user',
  async (updatedUser: UpdateUserData & bioFormData, { rejectWithValue }) => {
    try {
      if (Object.values(updatedUser).length < 0)
        return rejectWithValue('لم تمرر أي بيانات لتحديثها بعد');

      const res = await fetch(`${URL_API}/users/me/update`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedUser),
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data.message);

      return new UserResponse(data.data).toPlainObject();
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || 'فشل تحديث بيانات الحساب',
      );
    }
  },
);

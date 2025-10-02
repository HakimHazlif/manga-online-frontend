'use client';

import { ThemeStatus } from '@/types/user.enum';
import { UserResponse } from '@/lib/userResponse.class';
import { createAsyncThunk } from '@reduxjs/toolkit';

const URL_API = process.env.API_URL_BASE;

interface UpdateUserDate {
  username?: string;
  bio?: string;
  theme?: ThemeStatus;
  notify?: number;
}

export const updateUserData = createAsyncThunk(
  'user/update-theme',
  async (updatedUser: UpdateUserDate, { rejectWithValue }) => {
    try {
      if (Object.values(updatedUser).length < 0)
        return rejectWithValue('لم تمرر أي بيانات لتحديثها بعد');

      const res = await fetch(`${URL_API}/users/my-account/update`, {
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
      console.log(data);

      return new UserResponse(data.data.user).toPlainObject();
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || 'فشل تحديث بيانات الحساب',
      );
    }
  },
);

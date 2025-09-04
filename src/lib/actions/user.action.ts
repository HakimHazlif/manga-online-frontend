'use client';

import { URL_API } from '@/constants/url';
import { ThemeStatus } from '@/types/user.types';
import { createAsyncThunk } from '@reduxjs/toolkit';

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
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedUser),
      });

      const userData = await res.json();

      if (!res.ok) return rejectWithValue(userData.message);

      return {
        user: {
          id: userData.id,
          username: userData.username,
          email: userData.email,
          bio: userData.bio,
          avatar: userData.avatar,
          createdAt: userData.created_at,
          updatedAt: userData.updated_at,
          lastLogin: userData.last_login,
        },
        theme: userData.theme,
      };
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || 'فشل تحديث بيانات الحساب',
      );
    }
  },
);

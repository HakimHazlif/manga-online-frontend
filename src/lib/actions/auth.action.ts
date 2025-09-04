'use client';

import { SignupFormData } from '@/lib/schemas/signup.schema';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { LoginFormData } from '../schemas/login.schema';
import { URL_API } from '@/constants/url';

export const signup = createAsyncThunk(
  'user/signup',
  async (user: SignupFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      });

      const data = await res.json();

      if (!res.ok) return rejectWithValue(data.message);

      return user.email as string;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const confirmEmail = createAsyncThunk(
  'user/confirmSignup',
  async (token: string, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/confirm-signup/${token}`, {
        method: 'PATCH',
      });

      const data = await res.json();

      if (!res.ok) return rejectWithValue(data.message);

      const userData = data.data.user;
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
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const login = createAsyncThunk(
  'user/signup',
  async (user: LoginFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      });

      const data = await res.json();

      if (!res.ok) return rejectWithValue(data.message);

      const userData = data.data.user;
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
      return rejectWithValue((err as Error)?.message || 'فشل تسجيل الدخول');
    }
  },
);

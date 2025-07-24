'use client';

import { SignupFormData } from '@/lib/schemas/signup.schema';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { LoginFormData } from '../schemas/login.schema';

const URL_API = 'http://localhost:8500/api/v4';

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
      console.log(data, user);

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
    console.log(token);
    try {
      const res = await fetch(`${URL_API}/auth/confirm-signup/${token}`, {
        method: 'PATCH',
      });

      const data = await res.json();

      console.log(data);
      if (!res.ok) return rejectWithValue(data.message);

      const userData = data.data.user;
      return {
        id: userData.id,
        username: userData.username,
        email: userData.email,
        bio: userData.bio,
        avatar: userData.avatar,
        createdAt: userData.created_at,
        updatedAt: userData.created_at,
        lastLogin: userData.created_at,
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
        id: userData.id,
        username: userData.username,
        email: userData.email,
        bio: userData.bio,
        avatar: userData.avatar,
        createdAt: userData.created_at,
        updatedAt: userData.updated_at,
        lastLogin: userData.last_login,
      };
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل تسجيل الدخول');
    }
  },
);

'use client';

import { SignupFormData } from '@/app/signup/_schema/signup.schema';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { UserResponse } from '@/lib/userResponse.class';
import { LoginFormData } from '@/app/login/_schema/login.schema';

const URL_API = process.env.API_URL_BASE;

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
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data.message);

      return user.email as string;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const resendSignupToken = createAsyncThunk(
  'user/resend-signup-token',
  async (email: string, { rejectWithValue }) => {
    try {
      if (!email) throw new Error('البريد الالكتروني مطلوب');

      const res = await fetch(`${URL_API}/auth/resend-signup-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(email),
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data.message);

      return email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إرسال المعرّف');
    }
  },
);

export const confirmEmail = createAsyncThunk(
  'user/confirmSignup',
  async (token: string, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/confirm-signup/${token}`, {
        method: 'PATCH',
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data.message);

      return new UserResponse(data.data.user).toPlainObject();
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
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data.message);

      return new UserResponse(data.data.user).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل تسجيل الدخول');
    }
  },
);

export const setUser = createAsyncThunk(
  'user/set-user',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/set-user`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data.message);

      return new UserResponse(data.data.user).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const logout = createAsyncThunk(
  'user/login',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/logout`, {
        method: 'GET',
        credentials: 'include',
      });

      const data = await res.json();

      if (data.status === 'fail' || data.status === 'error')
        return rejectWithValue(data?.message || 'فشل الخروج');

      return;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل الخروج');
    }
  },
);

'use client';

import { SignupFormData } from '@/app/signup/_schema/signup.schema';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { UserResponse } from '@/lib/userResponse.class';
import { LoginFormData } from '@/app/login/_schema/login.schema';
import { UpdateUsernameFormData } from '@/schemas/updateUsername.schema';
import { EmailFormData } from '@/schemas/emailSchema';
import { PasswordFormData } from '@/schemas/passwordsSchema';
import { PasswordForgetData } from '@/schemas/emailOrUsernameSchema.';

const URL_API = `${process.env.API_URL_BASE}/auth`;

export const signup = createAsyncThunk(
  'user/signup',
  async (user: SignupFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message);

      return result.data.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const resendToken = createAsyncThunk(
  'user/resend-token',
  async (
    body: {
      email: string;
      newEmail?: string;
      process: 'confirm-signup' | 'confirm-update-email';
    },
    { rejectWithValue },
  ) => {
    try {
      const res = await fetch(`${URL_API}/resend-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message);

      return result.data.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إرسال المعرّف');
    }
  },
);

export const confirmEmail = createAsyncThunk(
  'user/confirmEmail',
  async (
    { token, process }: { token: string; process: string },
    { rejectWithValue },
  ) => {
    try {
      console.log(`${URL_API}/${process}/${token}`);
      const res = await fetch(`${URL_API}/${process}/${token}`, {
        method: 'PATCH',
        credentials: 'include',
      });

      const result = await res.json();

      console.log(result);
      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message);

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const login = createAsyncThunk(
  'user/login',
  async (user: LoginFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message);

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل تسجيل الدخول');
    }
  },
);

export const logout = createAsyncThunk(
  'user/logout',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/logout`, {
        method: 'GET',
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result?.message || 'فشل الخروج');

      return;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل الخروج');
    }
  },
);

export const updateUsername = createAsyncThunk(
  'user/update-username',
  async (data: UpdateUsernameFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/update-username`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message || 'فشل تغيير اسم المستخدم');

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || 'فشل تغيير اسم المستخدم',
      );
    }
  },
);

export const updateEmail = createAsyncThunk(
  'user/update-email',
  async (data: EmailFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/update-email`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message || 'فشل تغيير البريد الالكتروني');

      return result.data.email;
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || 'فشل تغيير البريد الالكتروني',
      );
    }
  },
);

export const updatePassword = createAsyncThunk(
  'user/update-password',
  async (data: PasswordFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/update-password`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message || 'فشل تغيير كلمة المرور');

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || 'فشل تغيير كلمة المرور',
      );
    }
  },
);

export const passwordForget = createAsyncThunk(
  'user/password-forget',
  async (data: PasswordForgetData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/password-forget`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message);

      return result.data.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message);
    }
  },
);

export const passwordReset = createAsyncThunk(
  'user/password-reset',
  async (
    { data, token }: { data: { password: string }; token: string },
    { rejectWithValue },
  ) => {
    try {
      const res = await fetch(`${URL_API}/password-reset/${token}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error')
        return rejectWithValue(result.message);

      return result.data.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message);
    }
  },
);

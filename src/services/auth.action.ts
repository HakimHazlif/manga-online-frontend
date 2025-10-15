'use client';

import { SignupFormData } from '@/app/signup/_schema/signup.schema';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { UserResponse } from '@/lib/userResponse.class';
import { LoginFormData } from '@/app/login/_schema/login.schema';
import { OAuthCallbackParams } from '@/types/oauth';
import { OAuthProviders } from '@/types/auth.enum';
import { UpdateUsernameFormData } from '@/schemas/updateUsername.schema';
import { EmailFormData } from '@/schemas/emailSchema';
import { PasswordFormData } from '@/schemas/passwordsSchema';
import { PasswordForgetData } from '@/schemas/emailOrUsernameSchema.';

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
    body: { email: string; newEmail?: string; process: string },
    { rejectWithValue },
  ) => {
    try {
      const res = await fetch(`${URL_API}/auth/resend-token`, {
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
      const res = await fetch(`${URL_API}/auth/${process}/${token}`, {
        method: 'PATCH',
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

export const login = createAsyncThunk(
  'user/login',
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
      const res = await fetch(`${URL_API}/auth/logout`, {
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

export const initiateOAuth = createAsyncThunk(
  'user/initiateOAuth',
  async (provider: OAuthProviders, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/${provider}/url`, {
        method: 'GET',
        credentials: 'include',
      });

      const result = await res.json();

      if (result.status === 'fail' || result.status === 'error') {
        return rejectWithValue(
          result.message || `فشل في الحصول على رابط ${provider}`,
        );
      }

      window.location.href = result.url;

      return null;
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || `فشل في الحصول على رابط ${provider}`,
      );
    }
  },
);

// other providers initiates

export const handleOAuthCallback = createAsyncThunk(
  'user/oauthCallback',
  async (
    { provider, code, state }: OAuthCallbackParams,
    { rejectWithValue },
  ) => {
    try {
      const res = await fetch(`${URL_API}/auth/${provider}/callback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code, state }),
      });

      const result = await res.json();

      if (!res.ok)
        return rejectWithValue(
          result.message || `فشل تسجيل الدخول عبر ${provider}`,
        );

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || `فشل تسجيل الدخول عبر ${provider}`,
      );
    }
  },
);

export const linkOAuthAccount = createAsyncThunk(
  'user/linkGoogle',
  async ({ provider, code }: OAuthCallbackParams, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/link/${provider}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code }),
      });

      const result = await res.json();

      if (!res.ok) return rejectWithValue(result.message || 'فشل ربط الحساب');

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل ربط الحساب');
    }
  },
);

export const unlinkOAuthAccount = createAsyncThunk(
  'user/unlinkGoogle',
  async (provider: string, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/unlink/${provider}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      const result = await res.json();

      if (!res.ok)
        return rejectWithValue(result.message || 'فشل فك ربط الحساب');

      return new UserResponse(result.data).toPlainObject();
    } catch (err) {
      return rejectWithValue(
        (err as Error)?.message || `فشل تسجيل الدخول عبر ${provider}`,
      );
    }
  },
);

export const updateUsername = createAsyncThunk(
  'user/update-username',
  async (data: UpdateUsernameFormData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/auth/update-username`, {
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
      const res = await fetch(`${URL_API}/auth/update-email`, {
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
      const res = await fetch(`${URL_API}/auth/update-password`, {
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
      const res = await fetch(`${URL_API}/auth/password-forget`, {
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
      const res = await fetch(`${URL_API}/auth/password-reset/${token}`, {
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

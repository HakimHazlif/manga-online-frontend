'use client';

import { SignupFormData } from '@/app/signup/_schema/signup.schema';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { UserResponse } from '@/lib/userResponse.class';
import { LoginFormData } from '@/app/login/_schema/login.schema';
import { UpdateUsernameFormData } from '@/schemas/updateUsername.schema';
import { EmailFormData } from '@/schemas/emailSchema';
import { PasswordFormData } from '@/schemas/passwordsSchema';
import { PasswordForgetData } from '@/schemas/emailOrUsernameSchema.';
import { getRequest, patchRequest, postRequest } from '@/lib/fetchData';
import { UserData } from '@/types/user';

const URL_API = `${process.env.API_URL_BASE}/auth`;

export const signup = createAsyncThunk(
  'user/signup',
  async (user: SignupFormData, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل إنشاء حساب';

    try {
      const result = await postRequest
        .includeCredentials()
        .setBody(JSON.stringify(user))
        .fetchSingleItemData<UserData>(`${URL_API}/signup`, {
          defaultErrorMsg,
        });

      return result.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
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
    const defaultErrorMsg = 'فشل إرسال المعرّف';

    try {
      const result = await postRequest
        .includeCredentials()
        .setBody(JSON.stringify(body))
        .fetchSingleItemData<UserData>(`${URL_API}/resend-token`, {
          defaultErrorMsg,
        });

      return result.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const confirmEmail = createAsyncThunk(
  'user/confirmEmail',
  async (
    { token, process }: { token: string; process: string },
    { rejectWithValue },
  ) => {
    const defaultErrorMsg = 'فشل إنشاء حساب';

    try {
      const result = await patchRequest
        .includeCredentials()
        .fetchSingleItemData<UserData>(`${URL_API}/${process}/${token}`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
    }
  },
);

export const login = createAsyncThunk(
  'user/login',
  async (user: LoginFormData, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل تسجيل الدخول';

    try {
      const result = await postRequest
        .includeCredentials()
        .setBody(JSON.stringify(user))
        .fetchSingleItemData<UserData>(`${URL_API}/login`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || 'فشل تسجيل الدخول');
    }
  },
);

export const logout = createAsyncThunk(
  'user/logout',
  async (_, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل تسجيل الخروج';

    try {
      await getRequest
        .includeCredentials()
        .fetchSingleItemData<UserData>(`${URL_API}/logout`, {
          defaultErrorMsg,
        });

      return;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const updateUsername = createAsyncThunk(
  'user/update-username',
  async (user: UpdateUsernameFormData, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل تغيير اسم المستخدم';

    try {
      const result = await patchRequest
        .includeCredentials()
        .setBody(JSON.stringify(user))
        .fetchSingleItemData<UserData>(`${URL_API}/update-username`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const updateEmail = createAsyncThunk(
  'user/update-email',
  async (user: EmailFormData, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل تغيير البريد الالكتروني';

    try {
      const result = await patchRequest
        .includeCredentials()
        .setBody(JSON.stringify(user))
        .fetchSingleItemData<UserData>(`${URL_API}/update-email`, {
          defaultErrorMsg,
        });

      return result.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const updatePassword = createAsyncThunk(
  'user/update-password',
  async (user: PasswordFormData, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل تغيير كلمة المرور';

    try {
      const result = await patchRequest
        .includeCredentials()
        .setBody(JSON.stringify(user))
        .fetchSingleItemData<UserData>(`${URL_API}/update-password`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const passwordForget = createAsyncThunk(
  'user/password-forget',
  async (user: PasswordForgetData, { rejectWithValue }) => {
    const defaultErrorMsg = 'فشل التوصل بالبريد الالكتروني. أعد المحاولة رجاء';

    try {
      const result = await postRequest
        .includeCredentials()
        .setBody(JSON.stringify(user))
        .fetchSingleItemData<UserData>(`${URL_API}/password-forget`, {
          defaultErrorMsg,
        });

      return result.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const passwordReset = createAsyncThunk(
  'user/password-reset',
  async (
    { user, token }: { user: { password: string }; token: string },
    { rejectWithValue },
  ) => {
    const defaultErrorMsg = 'فشل إعادة تعيين كلمة المرور';

    try {
      const result = await patchRequest
        .includeCredentials()
        .setBody(JSON.stringify(user))
        .fetchSingleItemData<UserData>(`${URL_API}/password-reset/${token}`, {
          defaultErrorMsg,
        });

      return result.email;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

import { OAuthCallbackParams } from '@/types/oauth';
import { OAuthProviders } from '@/types/auth.enum';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { UserResponse } from '@/lib/userResponse.class';

const URL_API = `${process.env.API_URL_BASE}/oauth`;

export const initiateOAuth = createAsyncThunk(
  'user/initiateOAuth',
  async (provider: OAuthProviders, { rejectWithValue }) => {
    try {
      const res = await fetch(`${URL_API}/${provider}/url`, {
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
      const res = await fetch(`${URL_API}/${provider}/callback`, {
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
      const res = await fetch(`${URL_API}/link/${provider}`, {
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
      const res = await fetch(`${URL_API}/unlink/${provider}`, {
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

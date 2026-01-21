import { OAuthCallbackParams } from '@/types/oauth';
import { OAuthProviders } from '@/types/auth.enum';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { UserResponse } from '@/lib/userResponse.class';
import { deleteRequest, getRequest, postRequest } from '@/lib/fetchData';
import { UserData } from '@/types/user';

const URL_API = `${process.env.API_URL_BASE}/oauth`;

export const initiateOAuth = createAsyncThunk(
  'user/initiateOAuth',
  async (provider: OAuthProviders, { rejectWithValue }) => {
    const defaultErrorMsg = `فشل في الحصول على رابط ${provider}`;

    try {
      const result = await getRequest
        .includeCredentials()
        .fetchSingleItemData<string>(`${URL_API}/${provider}/url`, {
          defaultErrorMsg,
        });

      window.location.href = result;

      return null;
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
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
    const defaultErrorMsg = `فشل تسجيل الدخول عبر ${provider}`;

    try {
      const result = await postRequest
        .includeCredentials()
        .setBody(JSON.stringify({ code, state }))
        .fetchSingleItemData<UserData>(`${URL_API}/${provider}/callback`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const linkOAuthAccount = createAsyncThunk(
  'user/linkGoogle',
  async ({ provider, code }: OAuthCallbackParams, { rejectWithValue }) => {
    const defaultErrorMsg = `فشل ربط الحساب مع ${provider}`;

    try {
      const result = await postRequest
        .includeCredentials()
        .setBody(JSON.stringify({ code }))
        .fetchSingleItemData<UserData>(`${URL_API}/link/${provider}`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

export const unlinkOAuthAccount = createAsyncThunk(
  'user/unlinkGoogle',
  async (provider: string, { rejectWithValue }) => {
    const defaultErrorMsg = `فشل فك ارتباط الحساب مع ${provider}`;

    try {
      const result = await deleteRequest
        .includeCredentials()
        .fetchSingleItemData<UserData>(`${URL_API}/unlink/${provider}`, {
          defaultErrorMsg,
        });

      return new UserResponse(result).toPlainObject();
    } catch (err) {
      return rejectWithValue((err as Error)?.message || defaultErrorMsg);
    }
  },
);

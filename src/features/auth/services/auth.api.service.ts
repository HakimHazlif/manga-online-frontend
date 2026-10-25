import { LoginFormData } from '@/features/auth/schemas/login.schema';
import { SignupFormData } from '@/app/signup/_schema/signup.schema';
import { SERVER_API } from '@/config/api';
import { Responser } from '@/lib/api/fetcher';
import { UserResponse } from '@/features/user/utils/userResponse.class';
import { PasswordForgetData } from '@/features/auth/schemas/emailOrUsernameSchema.';
import { EmailFormData } from '@/features/auth/schemas/emailSchema';
import { PasswordFormData } from '@/features/auth/schemas/passwordsSchema';
import { UpdateUsernameFormData } from '@/features/auth/schemas/updateUsername.schema';
import { User, UserData } from '@/features/user/types/user';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { EmailConfirmationAPIs } from '../enums/emailConfirmationAPIs';

type ResendTokenBody = {
  email: string;
  newEmail?: string;
  process: 'confirm-signup' | 'confirm-update-email';
};

export class AuthApiService {
  static API_ROUTE = `${SERVER_API}/auth`;
  static ACTIONS = {
    SIGNUP: 'user/signup',
    LOGING: 'user/login',
  };

  static signup = createAsyncThunk(
    this.ACTIONS.SIGNUP,
    async (body: SignupFormData, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل إنشاء حساب';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/signup`,
          body,
          defaultErrorMsg,
        });

        return result.email;
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static resendToken = createAsyncThunk(
    'user/resend-token',
    async (body: ResendTokenBody, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل إرسال المعرّف';
      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/reset-token`,
          body,
          defaultErrorMsg,
        });

        return result.email;
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static confirmEmail = createAsyncThunk(
    'user/confirmEmail',
    async (
      { token, process }: { token: string; process: EmailConfirmationAPIs },
      { rejectWithValue },
    ) => {
      const defaultErrorMsg = 'فشل إنشاء حساب';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/${process}/${token}`,
          method: 'PATCH',
          defaultErrorMsg,
        });

        return new UserResponse(result).toPlainObject();
      } catch (err) {
        return rejectWithValue((err as Error)?.message || 'فشل إنشاء حساب');
      }
    },
  );

  static login = createAsyncThunk(
    'user/login',
    async (body: LoginFormData, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل تسجيل الدخول';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/login`,
          body,
          defaultErrorMsg,
        });

        return new UserResponse(result).toPlainObject();
      } catch (err) {
        return rejectWithValue((err as Error)?.message || 'فشل تسجيل الدخول');
      }
    },
  );

  static logout = createAsyncThunk(
    'user/logout',
    async (_, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل تسجيل الخروج';

      try {
        await this.authRequest({
          url: `${this.API_ROUTE}/logout`,
          defaultErrorMsg,
        });

        return;
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static updateUsername = createAsyncThunk(
    'user/update-username',
    async (body: UpdateUsernameFormData, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل تغيير اسم المستخدم';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/update-username`,
          method: 'PATCH',
          body,
          defaultErrorMsg,
        });

        return new UserResponse(result).toPlainObject();
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static updateEmail = createAsyncThunk(
    'user/update-email',
    async (body: EmailFormData, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل تغيير البريد الالكتروني';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/update-email`,
          body,
          method: 'PATCH',
          defaultErrorMsg,
        });

        return result.email;
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static updatePassword = createAsyncThunk(
    'user/update-password',
    async (body: PasswordFormData, { rejectWithValue }) => {
      const defaultErrorMsg = 'فشل تغيير كلمة المرور';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/update-password`,
          body,
          method: 'PATCH',
          defaultErrorMsg,
        });

        return new UserResponse(result).toPlainObject();
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static passwordForget = createAsyncThunk(
    'user/password-forget',
    async (body: PasswordForgetData, { rejectWithValue }) => {
      const defaultErrorMsg =
        'فشل التوصل بالبريد الالكتروني. أعد المحاولة رجاء';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/password-forget`,
          body,
          method: 'POST',
          defaultErrorMsg,
        });

        return result.email;
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  static passwordReset = createAsyncThunk(
    'user/password-reset',
    async (
      { body, token }: { body: { password: string }; token: string },
      { rejectWithValue },
    ) => {
      const defaultErrorMsg = 'فشل إعادة تعيين كلمة المرور';

      try {
        const result = await this.authRequest({
          url: `${this.API_ROUTE}/password-reset/${token}`,
          body,
          method: 'PATCH',
          defaultErrorMsg,
        });

        return result.email;
      } catch (err) {
        return rejectWithValue((err as Error)?.message || defaultErrorMsg);
      }
    },
  );

  private static async authRequest({
    url,
    method = 'POST',
    body,
    defaultErrorMsg,
  }: {
    url: string;
    method?: 'POST' | 'PATCH';
    body?: unknown;
    defaultErrorMsg: string;
  }): Promise<UserData> {
    const fetcher = new Responser();
    const options: RequestInit = {
      method,
      credentials: 'include',
      body: body ? JSON.stringify(body) : undefined,
    };

    const result = await fetcher.fetchOne<UserData>(url, {
      options,
      defaultErrorMsg,
    });

    return result;
  }
}

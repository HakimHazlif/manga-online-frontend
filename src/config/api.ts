import { SignupFormData } from '@/app/signup/_schema/signup.schema';
import { EmailConfirmationTypes } from '@/features/auth/enums/emailConfirmationTypes';
import { PasswordForgetData } from '@/features/auth/schemas/emailOrUsernameSchema.';
import { EmailFormData } from '@/features/auth/schemas/emailSchema';
import { LoginFormData } from '@/features/auth/schemas/login.schema';
import { PasswordFormData } from '@/features/auth/schemas/passwordsSchema';
import { UpdateUsernameFormData } from '@/features/auth/schemas/updateUsername.schema';
import { ConfirmEmailArgs } from '@/features/auth/types/confirmEmail';
import { PasswordResetArgs } from '@/features/auth/types/passwordResetArgs';
import { ResendTokenBody } from '@/features/auth/types/ResendTokenBody';

// TODO: remove URL_API
export const URL_API = process.env.API_URL_BASE;
export const API_BASE = process.env.API_URL_BASE;

type ServerApis = {
  AUTH: {
    REFRESH: string;
    LOGIN: string;
  };
  MANGA: string;
  CHAPTERS: string;
};

export const SERVER_API: ServerApis = {
  AUTH: {
    REFRESH: `${API_BASE}/auth/refresh`,
    LOGIN: `${API_BASE}/auth/login`,
  },
  MANGA: `${API_BASE}/manga`,
  CHAPTERS: `${API_BASE}/chapters`,
};

export type EndpointRequest<U = void, O = void> = {
  url: string | ((args: U) => string);
  options: RequestInit | ((args: O) => RequestInit);
};

export const AUTH_API = {
  signup: {
    url: `${API_BASE}/auth/signup`,
    options: (body: SignupFormData) => ({
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<void, SignupFormData>,

  login: {
    url: `${API_BASE}/auth/login`,
    options: (body: LoginFormData) => ({
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<void, LoginFormData>,

  refresh: {
    url: `${API_BASE}/auth/refresh`,
    options: {
      method: 'GET',
      credentials: 'include',
    },
  } satisfies EndpointRequest,

  logout: {
    url: `${API_BASE}/auth/logout`,
    options: {
      method: 'GET',
      credentials: 'include',
    },
  } satisfies EndpointRequest,

  resendToken: {
    url: `${API_BASE}/auth/resend-verification`,
    options: (body: ResendTokenBody) => ({
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<void, ResendTokenBody>,

  confirmEmail: {
    url: ({ token, process }: ConfirmEmailArgs) =>
      `${API_BASE}/auth/${process}/${token}`,
    options: {
      method: 'PATCH',
      credentials: 'include',
    },
  } satisfies EndpointRequest<ConfirmEmailArgs>,

  passwordForget: {
    url: `${API_BASE}/auth/password-forget`,
    options: (body: PasswordForgetData) => ({
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<void, PasswordForgetData>,

  passwordReset: {
    url: ({ token }: { token: string }) =>
      `${API_BASE}/auth/password-reset/${token}`,
    options: (body: { password: string }) => ({
      method: 'PATCH',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<{ token: string }, { password: string }>,

  updateUsername: {
    url: `${API_BASE}/auth/update-username`,
    options: (body: UpdateUsernameFormData) => ({
      method: 'PATCH',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<void, UpdateUsernameFormData>,

  updateEmail: {
    url: `${API_BASE}/auth/update-email`,
    options: (body: EmailFormData) => ({
      method: 'PATCH',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<void, EmailFormData>,

  updatePassword: {
    url: `${API_BASE}/auth/update-password`,
    options: (body: PasswordFormData) => ({
      method: 'PATCH',
      credentials: 'include',
      body: JSON.stringify(body),
    }),
  } satisfies EndpointRequest<void, PasswordFormData>,
};

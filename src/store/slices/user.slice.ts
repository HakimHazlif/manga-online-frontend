'use client';

import { ThemeStatus } from '@/types/user.enum';
import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import {
  confirmEmail,
  handleOAuthCallback,
  initiateOAuth,
  linkOAuthAccount,
  login,
  logout,
  resendSignupToken,
  signup,
  unlinkOAuthAccount,
  updateEmail,
  updatePassword,
  updateUsername,
} from '../../services/auth.action';
import {
  updateAvatar,
  updateUserData,
  getMe,
} from '../../services/user.action';
import { RootState } from '../store';
import { User } from '@/types/user';

export type InitialState = {
  user: User;
  currentEmail: string;
  status: string;
  isLoggedIn: boolean;
  isSignupConfirmed: boolean;
  theme: ThemeStatus;
  error: string | null | unknown;
  usernameError: string | null | unknown;
  emailFormError: string | null | unknown;
  passwordFormError: string | null | unknown;
};

const getInitialTheme = (): ThemeStatus => {
  if (typeof window !== 'undefined') {
    return (
      (localStorage.getItem('theme') as ThemeStatus | null) ?? ThemeStatus.Dark
    );
  }
  return ThemeStatus.Dark;
};

export const initialState: InitialState = {
  user: {
    id: 0,
    providerId: undefined,
    authProvider: undefined,
    username: '',
    email: '',
    bio: '',
    avatar: '',
    createdAt: '',
    updatedAt: '',
    lastLogin: '',
  },
  currentEmail: '',
  status: 'idle',
  isLoggedIn: false,
  isSignupConfirmed: false,
  theme: getInitialTheme(),
  error: null,
  usernameError: null,
  emailFormError: null,
  passwordFormError: null,
};

const authSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    themeToggleByGuest: (state, action) => {
      state.theme = action.payload as ThemeStatus;
      localStorage.setItem('theme', action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logout.fulfilled, (state) => {
        state.user = initialState.user;
        state.status = initialState.status;
        state.isLoggedIn = initialState.isLoggedIn;
        state.isSignupConfirmed = initialState.isSignupConfirmed;
        state.theme = initialState.theme;
        state.error = initialState.error;
      })
      .addCase(getMe.rejected, (state) => {
        state.isLoggedIn = false;
        state.error = null;
        state.status = 'idle';
      });

    builder
      .addMatcher(
        isAnyOf(signup.fulfilled, resendSignupToken.fulfilled),
        (state, action) => {
          state.status = 'succeeded';
          state.currentEmail = action.payload;
          state.isLoggedIn = false;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(
          signup.pending,
          resendSignupToken.pending,
          login.pending,
          confirmEmail.pending,
          updateAvatar.pending,
          updateUsername.pending,
          updateUserData.pending,
          updateEmail.pending,
          updatePassword.pending,
          logout.pending,
          initiateOAuth.pending,
          handleOAuthCallback.pending,
          linkOAuthAccount.pending,
          unlinkOAuthAccount.pending,
        ),
        (state) => {
          state.status = 'loading';
          state.error = null;
          state.usernameError = null;
        },
      )
      .addMatcher(
        isAnyOf(
          login.fulfilled,
          confirmEmail.fulfilled,
          updateAvatar.fulfilled,
          updateUsername.fulfilled,
          updateUserData.fulfilled,
          updateEmail.fulfilled,
          updatePassword.fulfilled,
          getMe.fulfilled,
          handleOAuthCallback.fulfilled,
          linkOAuthAccount.fulfilled,
          unlinkOAuthAccount.fulfilled,
        ),
        (state, action) => {
          state.status = 'succeeded';
          state.user = action.payload.user;
          state.isLoggedIn = true;
          state.error = null;
          state.theme = action.payload.theme;
          localStorage.setItem('theme', action.payload.theme);
          state.usernameError = null;
        },
      )
      .addMatcher(
        isAnyOf(
          signup.rejected,
          resendSignupToken.rejected,
          login.rejected,
          confirmEmail.rejected,
          updateAvatar.rejected,
          updateUsername.rejected,
          updateUserData.rejected,
          updateEmail.rejected,
          updatePassword.rejected,
          logout.rejected,
          initiateOAuth.rejected,
          handleOAuthCallback.rejected,
          linkOAuthAccount.rejected,
          unlinkOAuthAccount.rejected,
        ),
        (state, action) => {
          state.status = 'failed';

          switch (action.type) {
            case 'user/update-username/rejected':
              state.usernameError = action.payload;
            case 'user/update-email/rejected':
              state.emailFormError = action.payload;
            case 'user/update-password/rejected':
              state.passwordFormError = action.payload;
            default:
              state.error = action.payload;
          }
        },
      );
  },
});

const user = (state: RootState) => state.user.user;
const authStatus = (state: RootState) => state.user.status;
const authError = (state: RootState) => state.user.error;
const isLoggedIn = (state: RootState) => state.user.isLoggedIn;
const theme = (state: RootState) => state.user.theme;
const isSignupConfirmed = (state: RootState) => state.user.isSignupConfirmed;

export { user, authError, authStatus, isLoggedIn, theme, isSignupConfirmed };
export const { themeToggleByGuest } = authSlice.actions;
export default authSlice.reducer;

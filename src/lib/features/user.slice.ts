import { User } from '@/types/user.types';
import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { confirmEmail, login, signup } from '../actions/auth.action';
import { RootState } from '../store/store';

type InitialState = {
  user: User;
  status: string;
  isLoggedIn: boolean;
  isSignupConfirmed: boolean;
  theme: string;
  error: string | null | unknown;
};

export const initialState: InitialState = {
  user: {
    id: '',
    username: '',
    email: '',
    bio: '',
    avatar: '',
    createdAt: '',
    updatedAt: '',
    lastLogin: '',
  },
  status: 'idle',
  isLoggedIn: false,
  isSignupConfirmed: false,
  theme: 'dark',
  error: null,
};

const authSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(signup.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.user = {
        ...state.user,
        email: action.payload,
      };
      state.error = null;
    });
    builder
      .addMatcher(
        isAnyOf(signup.pending, login.pending, confirmEmail.pending),
        (state) => {
          state.status = 'loading';
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(login.fulfilled, confirmEmail.fulfilled),
        (state, action) => {
          state.status = 'succeeded';
          state.user = action.payload;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(signup.rejected, login.rejected, confirmEmail.rejected),
        (state, action) => {
          state.status = 'failed';
          state.error = action.payload;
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
export default authSlice.reducer;

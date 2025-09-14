import { configureStore } from '@reduxjs/toolkit';
import userReducer, { InitialState } from '@/lib/features/user.slice';
import { initialState as defaultInitialState } from '@/lib/features/user.slice';

export function createTestStore(initialState: Partial<InitialState> = {}) {
  return configureStore({
    reducer: { user: userReducer },
    preloadedState: {
      user: {
        ...defaultInitialState,
        ...initialState,
      },
    },
  });
}

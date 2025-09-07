import { InitialState } from '@/lib/features/user.slice';
import { ReactNode } from 'react';
import { createTestStore } from './testStore';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';

export const renderWithRedux = (
  component: ReactNode,
  { initialState }: { initialState?: Partial<InitialState> } = {},
) => {
  const store = createTestStore(initialState);

  return { ...render(<Provider store={store}>{component}</Provider>), store };
};

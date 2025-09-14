import { InitialState } from '@/lib/features/user.slice';
import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@/context/ThemeProvider';
import { createTestStore } from './testStore';

export const renderWithRedux = (
  component: ReactNode,
  { initialState }: { initialState?: Partial<InitialState> } = {},
) => {
  const store = createTestStore(initialState);

  return {
    ...render(
      <Provider store={store}>
        <ThemeProvider>{component}</ThemeProvider>
      </Provider>,
    ),
    store,
  };
};

import userEvent from '@testing-library/user-event';

import ThemeToggle from './ThemeToggle';
import { screen, waitFor } from '@testing-library/dom';
import '@testing-library/jest-dom';
import { ThemeStatus } from '@/types/user.enum';
import { renderWithProviders } from '@/__test__/utils/renderWithProviders';

beforeEach(() => {
  (global.fetch as jest.Mock).mockClear();
});

describe('test ThemeToggle component', () => {
  test('Show the default theme', () => {
    renderWithProviders(<ThemeToggle />);
    const toggle = screen.getByRole('button');
    const darkIcon = screen.getByTestId('dark-mode-icon');
    expect(toggle).toBeInTheDocument();
    expect(darkIcon).toBeInTheDocument();
  });

  test('Toggle the theme by guest', async () => {
    renderWithProviders(<ThemeToggle />);
    const toggle = screen.getByRole('button');

    const user = userEvent.setup();
    await user.click(toggle);

    expect(toggle).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId('dark-mode-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('light-mode-icon')).toBeInTheDocument();
    });
  });

  test('Toggle the theme by user', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        id: '1',
        username: 'Adam',
        theme: ThemeStatus.Light,
      }),
    });

    renderWithProviders(<ThemeToggle />, {
      initialState: {
        isLoggedIn: true,
      },
    });

    const toggle = screen.getByRole('button');

    const user = userEvent.setup();
    await user.click(toggle);

    expect(toggle).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId('dark-mode-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('light-mode-icon')).toBeInTheDocument();
    });
  });

  test('Toggle the theme by user is failed', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    renderWithProviders(<ThemeToggle />, {
      initialState: {
        isLoggedIn: true,
      },
    });

    const toggle = screen.getByRole('button');

    const user = userEvent.setup();
    await user.click(toggle);

    expect(toggle).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId('dark-mode-icon')).toBeInTheDocument();
      expect(screen.queryByTestId('light-mode-icon')).not.toBeInTheDocument();
    });
  });
});

import userEvent from '@testing-library/user-event';
import { renderWithRedux } from '../../test-utils/renderWithRedux';
import ThemeToggle from './ThemeToggle';
import { screen, waitFor } from '@testing-library/dom';
import '@testing-library/jest-dom';

describe('test ThemeToggle component', () => {
  test('Show the default theme', () => {
    renderWithRedux(<ThemeToggle />);
    const toggle = screen.getByRole('button');
    const darkIcon = screen.getByTestId('dark-mode-icon');
    expect(toggle).toBeInTheDocument();
    expect(darkIcon).toBeInTheDocument();
  });

  test('Toggle the theme', async () => {
    renderWithRedux(<ThemeToggle />);
    const toggle = screen.getByRole('button');

    const user = userEvent.setup();
    await user.click(toggle);

    expect(toggle).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId('dark-mode-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('light-mode-icon')).toBeInTheDocument();
    });
  });
});

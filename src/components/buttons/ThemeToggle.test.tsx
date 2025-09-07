import { renderWithRedux } from '../../test-utils/renderWithRedux';
import ThemeToggle from './ThemeToggle';
import { screen } from '@testing-library/dom';
import '@testing-library/jest-dom';

describe('test ThemeToggle component', () => {
  test('Show the default theme', () => {
    renderWithRedux(<ThemeToggle />);
    const toggle = screen.getByRole('button');
    const darkIcon = screen.getByTestId('dark-mode-icon');
    expect(toggle).toBeInTheDocument();
    expect(darkIcon).toBeInTheDocument();
  });
});

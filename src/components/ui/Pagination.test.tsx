import { fireEvent, render, screen } from '@testing-library/react';
import Pagination from './Pagination';
import * as NextNavigation from 'next/navigation';
import userEvent from '@testing-library/user-event';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

describe('Pagination render test', () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should Pagination render successfully / sample: total pages = 5 and current page = 1', () => {
    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '1' : null),
    }));

    render(<Pagination totalPages={5} />);

    const buttons = screen.getAllByRole('button');

    expect(buttons).toHaveLength(5 + 2);
    expect(buttons[1]).toHaveClass('bg-primary-500 text-gray-800');
    expect(buttons[1]).not.toHaveClass(
      'bg-bluish-black hover:bg-primary-600 hover:text-gray-800',
    );
    expect(screen.getByTestId('pagination')).not.toHaveTextContent('...');
  });

  it('should Pagination render successfully / sample: total pages = 10 and current page is default or 1', () => {
    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '1' : null),
    }));

    render(<Pagination totalPages={10} />);

    // pagination: [1, 2, 3, 4, 5, 6, ..., 10], plus the next and prev buttons
    const buttons = screen.getAllByRole('button');

    expect(buttons).toHaveLength(7 + 2);
    expect(buttons[1]).toHaveClass('bg-primary-500 text-gray-800');
    expect(buttons[1]).not.toHaveClass(
      'bg-bluish-black hover:bg-primary-600 hover:text-gray-800',
    );
    expect(screen.getByTestId('pagination')).toHaveTextContent('...');
  });

  it('should Pagination render successfully / sample: total pages = 10 and current page = 2', () => {
    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '2' : null),
    }));

    render(<Pagination totalPages={10} />);

    const buttons = screen.getAllByRole('button');

    // pagination: [1, 2, 3, 4, 5, 6, 7, ..., 10], plus the next and prev buttons
    expect(buttons).toHaveLength(8 + 2);

    expect(buttons[1]).not.toHaveClass('bg-primary-500 text-gray-800');
    expect(buttons[1]).toHaveClass(
      'bg-bluish-black hover:bg-primary-600 hover:text-gray-800',
    );

    expect(buttons[2]).toHaveClass('bg-primary-500 text-gray-800');
    expect(buttons[2]).not.toHaveClass(
      'bg-bluish-black hover:bg-primary-600 hover:text-gray-800',
    );
    expect(screen.getByTestId('pagination')).toHaveTextContent('...');
  });

  it('should Pagination render successfully / sample: total pages = 10 and current page = 5', () => {
    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '5' : null),
    }));

    render(<Pagination totalPages={10} />);

    const buttons = screen.getAllByRole('button');

    // pagination: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], plus the next and prev buttons
    expect(buttons).toHaveLength(10 + 2);

    expect(buttons[5]).toHaveClass('bg-primary-500 text-gray-800');
    expect(buttons[5]).not.toHaveClass(
      'bg-bluish-black hover:bg-primary-600 hover:text-gray-800',
    );
    expect(screen.getByTestId('pagination')).not.toHaveTextContent('...');
  });

  it('should Pagination render successfully / sample: total pages = 10 and current page = 8', () => {
    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '8' : null),
    }));

    render(<Pagination totalPages={10} />);

    const buttons = screen.getAllByRole('button');

    // pagination: [1, '...', 3, 4, 5, 6, 7, 8, 9, 10], plus the next and prev buttons
    expect(buttons).toHaveLength(9 + 2);

    expect(buttons[7]).toHaveClass('bg-primary-500 text-gray-800');
    expect(buttons[7]).not.toHaveClass(
      'bg-bluish-black hover:bg-primary-600 hover:text-gray-800',
    );
    expect(screen.getByTestId('pagination')).toHaveTextContent('...');
  });

  it('should Pagination render successfully / sample: total pages = 20 and current page = 9', () => {
    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '9' : null),
    }));

    render(<Pagination totalPages={20} />);

    const buttons = screen.getAllByRole('button');

    // pagination: [1, '...', 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, '...', 20], plus the next and prev buttons
    // '...' is enclosed by span tag
    expect(buttons).toHaveLength(13 + 2);

    expect(buttons[7]).toHaveClass('bg-primary-500 text-gray-800');
    expect(buttons[7]).not.toHaveClass(
      'bg-bluish-black hover:bg-primary-600 hover:text-gray-800',
    );
    expect(screen.getAllByTestId('rest-pagination')).toHaveLength(2);
  });

  it('Should clicking on the next button work correctly', async () => {
    (NextNavigation.useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });

    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '1' : null),
      toString: () => 'page=1&sortBy=number',
    }));

    render(<Pagination totalPages={10} />);

    const nextButton = screen.getByRole('button', { name: /التالي/i });

    fireEvent.click(nextButton); // next button

    expect(mockPush).toHaveBeenCalledWith('?page=2&sortBy=number');
  });

  it('Should clicking on the prev button work correctly', async () => {
    (NextNavigation.useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });

    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '2' : null),
      toString: () => 'page=2&sortBy=number',
    }));

    render(<Pagination totalPages={10} />);

    const prevButton = screen.getByRole('button', { name: /السابق/i });

    fireEvent.click(prevButton); // prev button

    expect(mockPush).toHaveBeenCalledWith('?page=1&sortBy=number');
  });

  it('Should clicking on any other numric button work correctly', async () => {
    (NextNavigation.useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });

    (NextNavigation.useSearchParams as jest.Mock).mockImplementation(() => ({
      get: (key: string) => (key === 'page' ? '1' : null),
      toString: () => 'page=1&sortBy=number',
    }));

    render(<Pagination totalPages={10} />);

    //                       -
    // pagination: [1, 2, 3, 4, 5, 6, ..., 10], plus the next and prev buttons
    const buttons = screen.getAllByRole('button');

    fireEvent.click(buttons[4]); // click on button 4

    expect(buttons).toHaveLength(7 + 2);
    expect(mockPush).toHaveBeenCalledWith('?page=4&sortBy=number');
  });
});

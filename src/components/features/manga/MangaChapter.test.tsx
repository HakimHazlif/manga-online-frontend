import { chapters } from '@/__test__/utils/fakeChapter';
import { renderWithProviders } from '@/__test__/utils/renderWithProviders';
import MangaChapters from './MangaChapters';
import { screen, waitFor } from '@testing-library/dom';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(),
    has: jest.fn(),
    keys: jest.fn(),
    entries: jest.fn(),
    values: jest.fn(),
    toString: jest.fn(),
  }),
}));

describe('MangaChapter render test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should start loading state', () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
    });

    renderWithProviders(<MangaChapters mangaId={1} />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('should render data on success state', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        data: chapters,
        pagination: {
          page: 1,
          resultsNumber: 3,
          pages: 7,
          total: 20,
        },
      }),
    });

    renderWithProviders(<MangaChapters mangaId={1} />);

    expect(screen.getByRole('status')).toBeInTheDocument();

    await waitFor(() => {
      const chapterElements = screen.getAllByTestId('chapter-element');
      expect(chapterElements).toHaveLength(3);

      chapterElements.forEach((el, i) => {
        expect(el).toHaveTextContent(
          `الفصل ${chapters[i].number}: ${chapters[i].name}`,
        );
      });
    });
  });

  // add other test for error state
});

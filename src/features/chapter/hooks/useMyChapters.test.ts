import {
  createQueryWrapper,
  makeManagedChapter,
  makePage,
  makeManagedPage,
} from '@/__test__/utils/chapterDashboard';
import { useAppSelector } from '@/hooks/globalState.hook';
import { renderHook, waitFor } from '@testing-library/react';
import { ChapterApiService } from '../services/chapter.api.service';
import {
  MY_CHAPTERS_QUERY_KEY,
  useChapterPages,
  useMyChapters,
} from './useMyChapters';

jest.mock('@/hooks/globalState.hook', () => ({ useAppSelector: jest.fn() }));
jest.mock('@/store/slices/user.slice', () => ({ user: (s: unknown) => s }));
jest.mock('../services/chapter.api.service', () => ({
  ChapterApiService: { getMine: jest.fn(), getPages: jest.fn() },
}));

const getMine = ChapterApiService.getMine as jest.Mock;
const getPages = ChapterApiService.getPages as jest.Mock;
const signedInAs = (id: string | undefined) =>
  (useAppSelector as jest.Mock).mockReturnValue({ id });

describe('useMyChapters', () => {
  it('loads the requested page of chapters for the signed-in user', async () => {
    signedInAs('user-1');
    const result = makePage([makeManagedChapter()], 3);
    getMine.mockResolvedValue(result);
    const { Wrapper } = createQueryWrapper();

    const { result: hook } = renderHook(() => useMyChapters(2), {
      wrapper: Wrapper,
    });

    expect(hook.current.isLoading).toBe(true);
    await waitFor(() => expect(hook.current.data).toEqual(result));
    expect(getMine).toHaveBeenCalledWith(2);
  });

  it('does not request anything before the user is known', () => {
    signedInAs(undefined);
    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useMyChapters(1), { wrapper: Wrapper });

    expect(getMine).not.toHaveBeenCalled();
    expect(result.current.fetchStatus).toBe('idle');
  });

  // Chapters of one account must never be shown to the next one that signs in.
  it('keys the cache by user and page, so another account refetches', async () => {
    signedInAs('user-1');
    getMine.mockResolvedValue(makePage([makeManagedChapter()]));
    const { Wrapper, client } = createQueryWrapper();

    const { rerender } = renderHook(() => useMyChapters(2), {
      wrapper: Wrapper,
    });
    await waitFor(() => expect(getMine).toHaveBeenCalledTimes(1));
    expect(client.getQueryCache().getAll()[0].queryKey).toEqual([
      MY_CHAPTERS_QUERY_KEY,
      'user-1',
      2,
    ]);

    signedInAs('user-2');
    rerender();

    await waitFor(() => expect(getMine).toHaveBeenCalledTimes(2));
    expect(client.getQueryCache().getAll()[0].queryKey).toEqual([
      MY_CHAPTERS_QUERY_KEY,
      'user-2',
      2,
    ]);
  });

  it('keeps the previous page on screen while the next one loads', async () => {
    signedInAs('user-1');
    const first = makePage([makeManagedChapter({ id: 'a' })]);
    getMine.mockResolvedValueOnce(first);
    getMine.mockReturnValueOnce(new Promise(() => {}));
    const { Wrapper } = createQueryWrapper();

    const { result, rerender } = renderHook(({ page }) => useMyChapters(page), {
      wrapper: Wrapper,
      initialProps: { page: 1 },
    });
    await waitFor(() => expect(result.current.data).toEqual(first));

    rerender({ page: 2 });

    expect(result.current.data).toEqual(first);
    expect(result.current.isPlaceholderData).toBe(true);
  });

  it('exposes the failure so the panel can offer a retry', async () => {
    signedInAs('user-1');
    getMine.mockRejectedValue(new Error('فشل'));
    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useMyChapters(1), { wrapper: Wrapper });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});

describe('useChapterPages', () => {
  it('loads the pages of the chapter', async () => {
    const pages = [makeManagedPage('p1'), makeManagedPage('p2', { slug: 2 })];
    getPages.mockResolvedValue(pages);
    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useChapterPages('c1'), {
      wrapper: Wrapper,
    });

    await waitFor(() => expect(result.current.data).toEqual(pages));
    expect(getPages).toHaveBeenCalledWith('c1');
  });

  // Editing a stale order would silently overwrite someone else's changes.
  it('never serves a cached order: it refetches every time the editor opens', async () => {
    getPages.mockResolvedValue([makeManagedPage('p1')]);
    const { Wrapper } = createQueryWrapper();

    const first = renderHook(() => useChapterPages('c1'), { wrapper: Wrapper });
    await waitFor(() => expect(first.result.current.isSuccess).toBe(true));
    first.unmount();

    const second = renderHook(() => useChapterPages('c1'), {
      wrapper: Wrapper,
    });
    await waitFor(() => expect(second.result.current.isSuccess).toBe(true));

    expect(getPages).toHaveBeenCalledTimes(2);
  });

  it('reports an error when the pages cannot be loaded', async () => {
    getPages.mockRejectedValue(new Error('فشل'));
    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useChapterPages('c1'), {
      wrapper: Wrapper,
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});

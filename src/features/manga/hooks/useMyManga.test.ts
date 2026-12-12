import {
  createHookWrapper,
  loggedInState,
  makeManga,
  pageOf,
} from '@/__test__/utils/dashboardManga';
import { renderHook, waitFor } from '@testing-library/react';
import { MangaApiService } from '../services/manga.api.service';
import { MY_MANGA_QUERY_KEY, useMyManga } from './useMyManga';

jest.mock('../services/manga.api.service');

const getByUser = MangaApiService.getByUser as jest.Mock;

describe('useMyManga', () => {
  beforeEach(() => getByUser.mockReset());

  it('does not request anything for a guest', () => {
    const { wrapper } = createHookWrapper();

    const { result } = renderHook(() => useMyManga(1), { wrapper });

    expect(getByUser).not.toHaveBeenCalled();
    expect(result.current.fetchStatus).toBe('idle');
  });

  it('requests the page of the signed-in user and returns it', async () => {
    getByUser.mockResolvedValue(pageOf([makeManga({ name: 'Naruto' })], 3));
    const { wrapper } = createHookWrapper(loggedInState());

    const { result } = renderHook(() => useMyManga(2), { wrapper });

    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getByUser).toHaveBeenCalledWith(2);
    expect(result.current.data?.data[0].name).toBe('Naruto');
    expect(result.current.data?.pagination.pages).toBe(3);
  });

  it('caches each page and user separately, under the key the mutations invalidate', async () => {
    getByUser.mockResolvedValue(pageOf([]));
    const { wrapper, queryClient } = createHookWrapper(loggedInState('user-7'));

    const { result } = renderHook(() => useMyManga(4), { wrapper });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(
      queryClient.getQueryData([MY_MANGA_QUERY_KEY, 'user-7', 4]),
    ).toBeDefined();
    expect(
      queryClient.getQueryData([MY_MANGA_QUERY_KEY, 'user-7', 1]),
    ).toBeUndefined();
  });

  it('keeps the previous page on screen while the next one loads', async () => {
    let release: (value: unknown) => void = () => {};
    getByUser
      .mockResolvedValueOnce(pageOf([makeManga({ name: 'Page one' })], 2))
      .mockReturnValueOnce(new Promise((resolve) => (release = resolve)));
    const { wrapper } = createHookWrapper(loggedInState());

    const { result, rerender } = renderHook(({ page }) => useMyManga(page), {
      wrapper,
      initialProps: { page: 1 },
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    rerender({ page: 2 });

    expect(result.current.isPlaceholderData).toBe(true);
    expect(result.current.data?.data[0].name).toBe('Page one');

    release(pageOf([makeManga({ name: 'Page two' })], 2));
    await waitFor(() => expect(result.current.isPlaceholderData).toBe(false));
    expect(result.current.data?.data[0].name).toBe('Page two');
  });

  it('reports an error when the request fails', async () => {
    getByUser.mockRejectedValue(new Error('فشل'));
    const { wrapper } = createHookWrapper(loggedInState());

    const { result } = renderHook(() => useMyManga(1), { wrapper });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});

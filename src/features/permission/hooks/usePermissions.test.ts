import { renderHook, waitFor } from '@testing-library/react';
import {
  createProvidersWrapper,
  loggedInState,
} from '@/__test__/utils/createProvidersWrapper';
import { buildPermissions } from '@/__test__/utils/fakeDashboard';
import { PermissionApiService } from '../service/permission.api.service';
import { usePermissions } from './usePermissions';

jest.mock('../service/permission.api.service', () => ({
  PermissionApiService: { getPermissions: jest.fn() },
}));

describe('usePermissions', () => {
  test('does not request permissions without a signed-in user', () => {
    const { Wrapper } = createProvidersWrapper({ isLoggedIn: false });

    const { result } = renderHook(() => usePermissions(), { wrapper: Wrapper });

    expect(PermissionApiService.getPermissions).not.toHaveBeenCalled();
    expect(result.current.permissions.size).toBe(0);
  });

  test('exposes the permission names of the signed-in user', async () => {
    jest
      .mocked(PermissionApiService.getPermissions)
      .mockResolvedValue(buildPermissions('view_dashboard', 'manage_manga'));
    const { Wrapper, queryClient } = createProvidersWrapper(loggedInState());

    const { result } = renderHook(() => usePermissions(), { wrapper: Wrapper });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect([...result.current.permissions]).toEqual([
      'view_dashboard',
      'manage_manga',
    ]);
    expect(queryClient.getQueryData(['permissions', 'user-1'])).toBeDefined();
  });

  test('exposes no permissions when the request fails', async () => {
    jest
      .mocked(PermissionApiService.getPermissions)
      .mockRejectedValue(new Error('forbidden'));
    const { Wrapper } = createProvidersWrapper(loggedInState());

    const { result } = renderHook(() => usePermissions(), { wrapper: Wrapper });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.permissions.size).toBe(0);
  });
});

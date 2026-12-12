import { renderHook } from '@testing-library/react';
import { usePermissions } from '@/features/permission/hooks/usePermissions';
import {
  createProvidersWrapper,
  loggedInState,
} from '@/__test__/utils/createProvidersWrapper';
import { InitialState } from '@/store/slices/user.slice';
import { useAllowedPermission } from './useAllowedPermission';

jest.mock('@/features/permission/hooks/usePermissions', () => ({
  usePermissions: jest.fn(),
}));

const setPermissions = (
  state: Partial<ReturnType<typeof usePermissions>> = {},
) =>
  jest.mocked(usePermissions).mockReturnValue({
    permissions: new Set<string>(),
    isLoading: false,
    isError: false,
    ...state,
  });

const renderAllowed = (
  permission: string,
  initialState: Partial<InitialState> = loggedInState(),
) => {
  const { Wrapper } = createProvidersWrapper(initialState);
  return renderHook(() => useAllowedPermission(permission), {
    wrapper: Wrapper,
  }).result.current;
};

describe('useAllowedPermission', () => {
  test('allows a logged-in user who holds the permission', () => {
    setPermissions({ permissions: new Set(['read_dashboard_stats']) });

    expect(renderAllowed('read_dashboard_stats')).toEqual({
      isLoading: false,
      isAllowed: true,
    });
  });

  test('denies a logged-in user who lacks the permission', () => {
    setPermissions({ permissions: new Set(['read_recent_posts']) });

    expect(renderAllowed('read_dashboard_stats').isAllowed).toBe(false);
  });

  test('matches permission names exactly', () => {
    setPermissions({ permissions: new Set(['read_dashboard']) });

    expect(renderAllowed('read_dashboard_stats').isAllowed).toBe(false);
  });

  test('denies a guest even if permissions are present', () => {
    setPermissions({ permissions: new Set(['read_dashboard_stats']) });

    expect(
      renderAllowed('read_dashboard_stats', { isLoggedIn: false }),
    ).toEqual({ isLoading: false, isAllowed: false });
  });

  test('denies when the permissions request fails', () => {
    setPermissions({
      permissions: new Set(['read_dashboard_stats']),
      isError: true,
    });

    expect(renderAllowed('read_dashboard_stats')).toEqual({
      isLoading: false,
      isAllowed: false,
    });
  });

  test('reports loading and denies while permissions load', () => {
    setPermissions({ isLoading: true });

    expect(renderAllowed('read_dashboard_stats')).toEqual({
      isLoading: true,
      isAllowed: false,
    });
  });
});

import {
  createHookWrapper,
  loggedInState,
} from '@/__test__/utils/dashboardManga';
import { DashboardProvider } from '@/context/dashboardProvider.context';
import { usePermissions } from '@/features/permission/hooks/usePermissions';
import { InitialState } from '@/store/slices/user.slice';
import { render, screen } from '@testing-library/react';
import { usePathname, useRouter } from 'next/navigation';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import DashboardGuard from './DashboardGuard';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));
jest.mock('../../../features/permission/hooks/usePermissions');

const replace = jest.fn();
const permissionsHook = usePermissions as jest.Mock;

const setPermissions = (
  names: string[],
  { isLoading = false, isError = false } = {},
) =>
  permissionsHook.mockReturnValue({
    permissions: new Set(names),
    isLoading,
    isError,
  });

const renderGuard = (
  state: Partial<InitialState> = loggedInState(),
  path = '/dashboard/manga',
) => {
  (usePathname as jest.Mock).mockReturnValue(path);
  (useRouter as jest.Mock).mockReturnValue({ replace });
  const { store, queryClient } = createHookWrapper(state);

  return render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <DashboardProvider>
          <DashboardGuard>
            <p>محتوى لوحة المانجا</p>
          </DashboardGuard>
        </DashboardProvider>
      </QueryClientProvider>
    </Provider>,
  );
};

const PROTECTED = 'محتوى لوحة المانجا';

describe('DashboardGuard on /dashboard/manga', () => {
  beforeEach(() => replace.mockClear());

  describe('who may enter', () => {
    it('lets in a signed-in user with manage_manga', () => {
      setPermissions(['manage_manga']);

      renderGuard();

      expect(screen.getByText(PROTECTED)).toBeInTheDocument();
      expect(replace).not.toHaveBeenCalled();
    });

    it('also lets them into a sub-path of the page', () => {
      setPermissions(['manage_manga']);

      renderGuard(loggedInState(), '/dashboard/manga/anything');

      expect(screen.getByText(PROTECTED)).toBeInTheDocument();
    });

    it.each([
      ['add_manga'],
      ['edit_manga', 'edit_any_manga'],
      ['delete_manga', 'delete_any_manga'],
      ['manage_hot_manga'],
      ['manage_chapters', 'view_dashboard'],
    ])('keeps out a user who has only %s', (...names) => {
      setPermissions(names);

      renderGuard();

      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).toHaveBeenCalledWith('/');
    });

    it('keeps out a user with no permission at all', () => {
      setPermissions([]);

      renderGuard();

      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).toHaveBeenCalledWith('/');
    });

    it('does not let manage_manga open a different path that only starts with the same letters', () => {
      setPermissions(['manage_manga']);

      renderGuard(loggedInState(), '/dashboard/manga-private');

      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).toHaveBeenCalledWith('/');
    });

    it('does not let manage_manga open another dashboard page', () => {
      setPermissions(['manage_manga']);

      renderGuard(loggedInState(), '/dashboard/hot-manga');

      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).toHaveBeenCalledWith('/');
    });
  });

  describe('guests', () => {
    it('sends a guest to the login page and shows nothing', () => {
      setPermissions(['manage_manga']);

      renderGuard({ isLoggedIn: false, status: 'succeeded' });

      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).toHaveBeenCalledWith('/login');
      expect(replace).not.toHaveBeenCalledWith('/');
    });

    it('does not trust permissions in the cache when nobody is signed in', () => {
      setPermissions(['manage_manga']);

      renderGuard({ isLoggedIn: false, status: 'succeeded' });

      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
    });
  });

  describe('while the answer is not known yet', () => {
    it('shows a spinner, not the page, while the session is being checked', () => {
      setPermissions(['manage_manga']);

      renderGuard({ ...loggedInState(), status: 'loading' });

      expect(screen.getByRole('status')).toBeInTheDocument();
      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).not.toHaveBeenCalled();
    });

    it('shows a spinner, not the page, while the permissions load', () => {
      setPermissions([], { isLoading: true });

      renderGuard();

      expect(screen.getByRole('status')).toBeInTheDocument();
      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).not.toHaveBeenCalled();
    });

    it('does not redirect before the session check has run', () => {
      setPermissions(['manage_manga']);

      renderGuard({ isLoggedIn: false, status: 'idle' });

      expect(screen.getByRole('status')).toBeInTheDocument();
      expect(replace).not.toHaveBeenCalled();
    });
  });

  describe('when the permissions cannot be loaded', () => {
    it('grants nothing: the page stays hidden and the user is sent away', () => {
      setPermissions(['manage_manga'], { isError: true });

      renderGuard();

      expect(screen.queryByText(PROTECTED)).not.toBeInTheDocument();
      expect(replace).toHaveBeenCalledWith('/');
    });
  });
});

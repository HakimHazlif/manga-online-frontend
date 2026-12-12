import { dashboardNavs } from './dashboardNavs';

describe('dashboardNavs', () => {
  test('starts with the overview, guarded by view_dashboard', () => {
    expect(dashboardNavs[0]).toMatchObject({
      href: '/dashboard',
      permission: 'view_dashboard',
      available: true,
    });
  });

  test('guards every section with a permission', () => {
    dashboardNavs.forEach(({ permission }) => {
      expect(permission.trim()).not.toBe('');
    });
  });

  test('keeps every section under /dashboard', () => {
    dashboardNavs.forEach(({ href }) => {
      expect(href === '/dashboard' || href.startsWith('/dashboard/')).toBe(
        true,
      );
    });
  });

  test('has unique routes and unique permissions', () => {
    const hrefs = dashboardNavs.map(({ href }) => href);
    const permissions = dashboardNavs.map(({ permission }) => permission);

    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(new Set(permissions).size).toBe(permissions.length);
  });

  test('maps each section to its permission', () => {
    expect(
      Object.fromEntries(
        dashboardNavs.map(({ href, permission }) => [href, permission]),
      ),
    ).toEqual({
      '/dashboard': 'view_dashboard',
      '/dashboard/manga': 'manage_manga',
      '/dashboard/hot-manga': 'manage_hot_manga',
      '/dashboard/chapters': 'manage_chapters',
      '/dashboard/pages': 'manage_pages',
      '/dashboard/users': 'view_users',
    });
  });

  test('marks the pages section as not available yet', () => {
    expect(
      dashboardNavs
        .filter(({ available }) => !available)
        .map(({ href }) => href),
    ).toEqual(['/dashboard/pages']);
  });
});

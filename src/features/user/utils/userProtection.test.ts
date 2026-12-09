import { isAdminUser, isModeratable } from './userProtection';

const user = (id: string, roleName: string) => ({
  id,
  role: { id: 'role', name: roleName },
});

describe('userProtection', () => {
  ['ADMIN', 'Admin', 'admin'].forEach((name) => {
    test(`${name} is an admin`, () => {
      expect(isAdminUser(user('u', name))).toBe(true);
    });
  });

  test('an admin is never moderatable', () => {
    expect(isModeratable(user('u', 'ADMIN'), 'me')).toBe(false);
  });

  test('the signed-in user is never moderatable', () => {
    expect(isModeratable(user('me', 'USER'), 'me')).toBe(false);
  });

  test('another regular user is moderatable', () => {
    expect(isModeratable(user('u', 'USER'), 'me')).toBe(true);
  });
});

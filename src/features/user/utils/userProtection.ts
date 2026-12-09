import { ManagedUser } from '../types/userManagement';

/** The server compares case-insensitively; so does the UI. */
export const isAdminUser = (user: Pick<ManagedUser, 'role'>): boolean =>
  user.role.name.toUpperCase() === 'ADMIN';

/**
 * Whether the dashboard may offer moderation actions on `user`. The server
 * enforces the same rules: an ADMIN and the signed-in user are never targets.
 */
export const isModeratable = (
  user: Pick<ManagedUser, 'id' | 'role'>,
  currentUserId: string,
): boolean => !isAdminUser(user) && user.id !== currentUserId;

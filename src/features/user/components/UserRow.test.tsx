import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ManagedUser } from '../types/userManagement';
import { UserStatus } from '../enums/user.enum';
import UserRow from './UserRow';

const baseUser: ManagedUser = {
  id: 'u1',
  username: 'reader',
  email: 'reader@example.com',
  avatar: null,
  authProvider: null,
  roleId: 'r1',
  role: { id: 'r1', name: 'USER' },
  status: UserStatus.Active,
  isVerified: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  lastLogin: '2026-02-01T00:00:00.000Z',
};

const renderRow = (
  user: ManagedUser,
  rights: { canChangeStatus: boolean; canDelete: boolean },
) =>
  render(
    <table>
      <tbody>
        <UserRow
          user={user}
          isSelf={false}
          {...rights}
          onChangeStatus={jest.fn()}
          onDelete={jest.fn()}
        />
      </tbody>
    </table>,
  );

describe('UserRow', () => {
  test('shows the status action and the delete action independently', () => {
    renderRow(baseUser, { canChangeStatus: true, canDelete: false });

    expect(screen.getByLabelText('تغيير حالة reader')).toBeInTheDocument();
    expect(screen.queryByLabelText(/حذف reader/)).not.toBeInTheDocument();
  });

  test('shows the delete action alone', () => {
    renderRow(baseUser, { canChangeStatus: false, canDelete: true });

    expect(screen.getByLabelText(/حذف reader/)).toBeInTheDocument();
    expect(screen.queryByLabelText(/تغيير حالة/)).not.toBeInTheDocument();
  });

  test('labels an admin as protected', () => {
    renderRow(
      { ...baseUser, role: { id: 'r0', name: 'ADMIN' } },
      { canChangeStatus: false, canDelete: false },
    );

    expect(screen.getByText('حساب محمي')).toBeInTheDocument();
  });
});

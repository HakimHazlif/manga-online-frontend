import Avatar from '@/components/ui/images/Avatar';
import { LOCALE } from '@/lib/number.helpers';
import { LuShieldCheck, LuTrash2, LuUserCog } from 'react-icons/lu';
import { ManagedUser } from '../types/userManagement';
import { isAdminUser } from '../utils/userProtection';
import UserStatusBadge from './UserStatusBadge';

const ACTION_BUTTON =
  'flex size-10 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-primary-400';

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString(LOCALE, { dateStyle: 'medium' });

type UserRowProps = {
  user: ManagedUser;
  isSelf: boolean;
  canChangeStatus: boolean;
  canDelete: boolean;
  onChangeStatus: () => void;
  onDelete: () => void;
};

const UserRow = ({
  user,
  isSelf,
  canChangeStatus,
  canDelete,
  onChangeStatus,
  onDelete,
}: UserRowProps) => {
  const admin = isAdminUser(user);

  return (
    <tr className="border-t border-color-6/20 hover:bg-surface-hover">
      <th scope="row" className="p-2 text-start font-normal">
        <div className="flex items-center gap-3">
          <Avatar.MemberAvatar user={user} size={2.5} />
          <div className="min-w-0">
            <p className="truncate font-semibold">
              <bdi>{user.username}</bdi>
              {isSelf && <span className="text-color-4"> (أنت)</span>}
            </p>
            <p className="truncate text-sm text-color-4" dir="ltr">
              {user.email}
            </p>
          </div>
        </div>
      </th>
      <td className="p-2">
        <span className="flex items-center gap-1.5">
          {admin && (
            <LuShieldCheck
              size={16}
              className="text-primary-500"
              aria-hidden="true"
            />
          )}
          <bdi>{user.role.name}</bdi>
        </span>
      </td>
      <td className="p-2">
        <UserStatusBadge status={user.status} />
        {!user.isVerified && (
          <span className="ms-2 text-xs text-color-4">غير مفعّل</span>
        )}
      </td>
      <td className="p-2 text-sm text-color-3">
        <bdi>{formatDate(user.createdAt)}</bdi>
      </td>
      <td className="p-2 text-sm text-color-3">
        <bdi>{formatDate(user.lastLogin)}</bdi>
      </td>
      <td className="p-2">
        <div className="flex items-center justify-end gap-1">
          {admin && <span className="text-xs text-color-4">حساب محمي</span>}
          {canChangeStatus && (
            <button
              type="button"
              onClick={onChangeStatus}
              aria-label={`تغيير حالة ${user.username}`}
              className={`${ACTION_BUTTON} text-color-3 hover:bg-surface-2`}
            >
              <LuUserCog size={18} aria-hidden="true" />
            </button>
          )}
          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              aria-label={`حذف ${user.username} نهائياً`}
              className={`${ACTION_BUTTON} text-red-600 hover:bg-red-500/10`}
            >
              <LuTrash2 size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default UserRow;

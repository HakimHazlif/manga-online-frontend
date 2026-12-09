'use client';

import Pagination from '@/components/ui/Pagination';
import DashboardPanel from '@/features/dashboard/components/dashboardPanel';
import { usePermissions } from '@/features/permission/hooks/usePermissions';
import { useAppSelector } from '@/hooks/globalState.hook';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { user as currentUser } from '@/store/slices/user.slice';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { LuUsers } from 'react-icons/lu';
import UserDeleteDialog from './UserDeleteDialog';
import UserRow from './UserRow';
import UsersFilters from './UsersFilters';

import { ManagedUser } from '../types/userManagement';
import { useUserMutations } from '../hooks/useUserMutations';
import { UserStatus } from '../enums/user.enum';
import { useManagedUsers } from '../hooks/userManagedUsers';
import { isModeratable } from '../utils/userProtection';
import UserStatusDialog from './UserStatusDialog';
type DialogState =
  | { type: 'status'; user: ManagedUser }
  | { type: 'delete'; user: ManagedUser }
  | null;

const COLUMNS = ['المستخدم', 'الدور', 'الحالة', 'تاريخ التسجيل', 'آخر دخول'];

const UsersManager = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

  const { id: currentUserId } = useAppSelector(currentUser);
  const { permissions } = usePermissions();
  const { changeStatus, remove } = useUserMutations();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<UserStatus | ''>('');
  const [dialog, setDialog] = useState<DialogState>(null);
  const q = useDebouncedValue(search.trim());

  const { data, isLoading, isError, refetch } = useManagedUsers({
    page,
    q: q || undefined,
    status: status || undefined,
  });

  const users = data?.data ?? [];
  const totalPages = data?.pagination.pages ?? 0;

  // Changing a status and deleting are two separate rights.
  const canChangeStatus = permissions.has('edit_users');
  const canDelete = permissions.has('delete_users');

  const closeDialog = () => setDialog(null);

  // A new filter shows its first page.
  const resetPage = () => {
    if (!searchParams.has('page')) return;

    const params = new URLSearchParams(searchParams.toString());
    params.delete('page');
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <>
      <DashboardPanel
        title="المستخدمون"
        description="جميع حسابات الموقع وحالتها"
        Icon={LuUsers}
        isLoading={isLoading}
        isError={isError}
        isEmpty={false}
        onRetry={() => refetch()}
      >
        <UsersFilters
          search={search}
          status={status}
          onSearchChange={(value) => {
            setSearch(value);
            resetPage();
          }}
          onStatusChange={(value) => {
            setStatus(value);
            resetPage();
          }}
        />

        {users.length === 0 ? (
          <p className="rounded-xl border border-dashed border-color-6/40 p-6 text-center text-color-3">
            لا يوجد مستخدمون مطابقون
          </p>
        ) : (
          <div className="scrollbar-custom-1 overflow-x-auto">
            <table className="w-full min-w-176 text-start">
              <caption className="sr-only">قائمة المستخدمين</caption>
              <thead>
                <tr className="text-sm text-color-4">
                  {COLUMNS.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="p-2 text-start font-normal"
                    >
                      {column}
                    </th>
                  ))}
                  <th scope="col" className="p-2 text-end font-normal">
                    <span className="sr-only">إجراءات</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const actionable = isModeratable(user, currentUserId);

                  return (
                    <UserRow
                      key={user.id}
                      user={user}
                      isSelf={user.id === currentUserId}
                      canChangeStatus={canChangeStatus && actionable}
                      canDelete={canDelete && actionable}
                      onChangeStatus={() => setDialog({ type: 'status', user })}
                      onDelete={() => setDialog({ type: 'delete', user })}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="صفحات المستخدمين"
            className="mt-4 flex justify-center overflow-x-auto"
          >
            <Pagination totalPages={totalPages} />
          </nav>
        )}
      </DashboardPanel>

      {dialog?.type === 'status' && (
        <UserStatusDialog
          user={dialog.user}
          isSaving={changeStatus.isPending}
          onClose={closeDialog}
          onSave={(nextStatus) =>
            changeStatus.mutate(
              { id: dialog.user.id, status: nextStatus },
              { onSuccess: closeDialog },
            )
          }
        />
      )}
      {dialog?.type === 'delete' && (
        <UserDeleteDialog
          user={dialog.user}
          isDeleting={remove.isPending}
          onClose={closeDialog}
          onDelete={() =>
            remove.mutate(dialog.user.id, { onSuccess: closeDialog })
          }
        />
      )}
    </>
  );
};

export default UsersManager;

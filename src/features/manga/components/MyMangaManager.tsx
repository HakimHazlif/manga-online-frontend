'use client';

import DeleteConfirmation from '@/components/ui/DeleteConfirmation';
import Pagination from '@/components/ui/Pagination';
import DashboardPanel from '@/features/dashboard/components/dashboardPanel';
import { useMangaStatuses } from '@/features/dashboard/hooks/useMangaStatuses';
import { usePermissions } from '@/features/permission/hooks/usePermissions';
import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { LuBookOpen, LuPlus } from 'react-icons/lu';
import { useMangaMutations } from '../hooks/useMangaMutations';
import { useMyManga } from '../hooks/useMyManga';
import { Manga } from '../types/manga';
import MyMangaItem from './MyMangaItem';
import MangaFormDialog from './MangaFormDialog';

type DialogState =
  | { type: 'create' }
  | { type: 'edit'; manga: Manga }
  | { type: 'delete'; manga: Manga }
  | null;

const MyMangaManager = () => {
  const page = Number(useSearchParams().get('page')) || 1;
  const { permissions } = usePermissions();
  const { data, isLoading, isError, refetch } = useMyManga(page);
  const { data: statuses = [] } = useMangaStatuses();
  const { remove } = useMangaMutations();
  const [dialog, setDialog] = useState<DialogState>(null);

  const mangaList = data?.data ?? [];
  const totalPages = data?.pagination.pages ?? 0;
  const canAdd = permissions.has('add_manga');
  const canEdit =
    permissions.has('edit_manga') || permissions.has('edit_any_manga');
  const canDelete =
    permissions.has('delete_manga') || permissions.has('delete_any_manga');
  const statusLabels = new Map(statuses.map(({ id, label }) => [id, label]));

  const closeDialog = () => setDialog(null);

  const deleteManga = (manga: Manga) =>
    remove.mutate(manga.id, { onSuccess: closeDialog });

  return (
    <>
      <DashboardPanel
        title="مانجاتي"
        description="العناوين التي أضفتها إلى الموقع"
        Icon={LuBookOpen}
        isLoading={isLoading}
        isError={isError}
        isEmpty={mangaList.length === 0}
        onRetry={() => refetch()}
        action={
          canAdd && (
            <button
              type="button"
              onClick={() => setDialog({ type: 'create' })}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
            >
              <LuPlus aria-hidden="true" />
              إضافة مانجا
            </button>
          )
        }
      >
        <ul className="space-y-1">
          {mangaList.map((manga) => (
            <MyMangaItem
              key={manga.id}
              manga={manga}
              statusLabel={statusLabels.get(manga.statusId)}
              canEdit={canEdit}
              canDelete={canDelete}
              onEdit={() => setDialog({ type: 'edit', manga })}
              onDelete={() => setDialog({ type: 'delete', manga })}
            />
          ))}
        </ul>

        {totalPages > 1 && (
          <nav
            aria-label="صفحات المانجا"
            className="mt-4 flex justify-center overflow-x-auto"
          >
            <Pagination totalPages={totalPages} />
          </nav>
        )}
      </DashboardPanel>

      {dialog?.type === 'create' && <MangaFormDialog onClose={closeDialog} />}
      {dialog?.type === 'edit' && (
        <MangaFormDialog manga={dialog.manga} onClose={closeDialog} />
      )}
      {dialog?.type === 'delete' && (
        <DeleteConfirmation
          itemName={`"${dialog.manga.name}"`}
          isDeleting={remove.isPending}
          onClose={closeDialog}
          onDelete={() => deleteManga(dialog.manga)}
        />
      )}
    </>
  );
};

export default MyMangaManager;

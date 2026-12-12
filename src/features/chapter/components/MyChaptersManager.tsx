'use client';

import DeleteConfirmation from '@/components/ui/DeleteConfirmation';
import Pagination from '@/components/ui/Pagination';
import DashboardPanel from '@/features/dashboard/components/dashboardPanel';
import { usePermissions } from '@/features/permission/hooks/usePermissions';
import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import { MdOutlineMenuBook } from 'react-icons/md';
import { useChapterMutations } from '../hooks/useChapterMutations';
import { useMyChapters } from '../hooks/useMyChapters';
import { ManagedChapter } from '../types/chapterManagement';
import ChapterFormDialog from './ChapterFormDialog';
import MyChapterItem from './MyChapterItem';

type DialogState =
  | { type: 'create' }
  | { type: 'edit'; chapter: ManagedChapter }
  | { type: 'delete'; chapter: ManagedChapter }
  | null;

const MyChaptersManager = () => {
  const page = Number(useSearchParams().get('page')) || 1;
  const { id: userId } = useAppSelector(user);
  const { permissions } = usePermissions();
  const { data, isLoading, isError, refetch } = useMyChapters(page);
  const { remove } = useChapterMutations();
  const [dialog, setDialog] = useState<DialogState>(null);

  const chapters = data?.data ?? [];
  const totalPages = data?.pagination.pages ?? 0;

  const canAddToAnyManga = permissions.has('add_chapter_to_any_manga');
  const canEditAny = permissions.has('edit_any_chapter');
  const canDeleteAny = permissions.has('delete_any_chapter');
  // Any of these lets the backend list every chapter, not only the user's.
  const seesAll = canAddToAnyManga || canEditAny || canDeleteAny;
  const canAdd = canAddToAnyManga || permissions.has('add_chapter');

  const canEdit = (chapter: ManagedChapter) =>
    canEditAny ||
    (permissions.has('edit_chapter') && chapter.userId === userId);
  const canDelete = (chapter: ManagedChapter) =>
    canDeleteAny ||
    (permissions.has('delete_chapter') && chapter.userId === userId);

  const closeDialog = () => setDialog(null);

  return (
    <>
      <DashboardPanel
        title={seesAll ? 'الفصول' : 'فصولي'}
        description={
          seesAll ? 'جميع فصول الموقع' : 'الفصول التي أضفتها إلى الموقع'
        }
        Icon={MdOutlineMenuBook}
        isLoading={isLoading}
        isError={isError}
        isEmpty={chapters.length === 0}
        onRetry={() => refetch()}
        action={
          canAdd && (
            <button
              type="button"
              onClick={() => setDialog({ type: 'create' })}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
            >
              <LuPlus aria-hidden="true" />
              إضافة فصل
            </button>
          )
        }
      >
        <ul className="space-y-1">
          {chapters.map((chapter) => (
            <MyChapterItem
              key={chapter.id}
              chapter={chapter}
              canEdit={canEdit(chapter)}
              canDelete={canDelete(chapter)}
              onEdit={() => setDialog({ type: 'edit', chapter })}
              onDelete={() => setDialog({ type: 'delete', chapter })}
            />
          ))}
        </ul>

        {totalPages > 1 && (
          <nav
            aria-label="صفحات الفصول"
            className="mt-4 flex justify-center overflow-x-auto"
          >
            <Pagination totalPages={totalPages} />
          </nav>
        )}
      </DashboardPanel>

      {dialog?.type === 'create' && (
        <ChapterFormDialog
          canAddToAnyManga={canAddToAnyManga}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === 'edit' && (
        <ChapterFormDialog
          chapter={dialog.chapter}
          canAddToAnyManga={canAddToAnyManga}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === 'delete' && (
        <DeleteConfirmation
          itemName={`الفصل ${dialog.chapter.number} من "${dialog.chapter.manga.name}"`}
          isDeleting={remove.isPending}
          onClose={closeDialog}
          onDelete={() =>
            remove.mutate(dialog.chapter.id, { onSuccess: closeDialog })
          }
        />
      )}
    </>
  );
};

export default MyChaptersManager;

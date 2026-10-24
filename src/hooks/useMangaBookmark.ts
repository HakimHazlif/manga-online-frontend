import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from './globalState.hook';
import { useBookmarkedManga } from './manga/bookmark/useBookmarkedManga';
import { useAddMangaToBookmarks } from './manga/bookmark/useAddMangaToBookmarks.hook';
import { useRemoveMangaFromBookmarks } from './manga/bookmark/useRemoveMangaFromBookmarks.hook';
import toast from 'react-hot-toast';
import { Dispatch, SetStateAction, useState } from 'react';
import { BookmarkStatus } from '@/types/bookmark.type';
import { FORRBIDEN_MSG } from '@/lib/error/errorMsg';

export function useMangaBookmark(
  mangaId: string,
  onClose: () => void,
): {
  isLoading: boolean;
  isActionPending: boolean;
  bookmarkStatus: BookmarkStatus;
  setBookmarkStatus: Dispatch<SetStateAction<BookmarkStatus>>;
  isBooked: boolean;
  onRemove: () => void;
  onAdd: () => void;
} {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const [bookmarkStatus, setBookmarkStatus] = useState<BookmarkStatus>(
    BookmarkStatus.Planned,
  );

  const { isBooked, isLoading } = useBookmarkedManga(mangaId);

  const { add, isLoading: isAdding } = useAddMangaToBookmarks();
  const { remove, isLoading: isRemoving } = useRemoveMangaFromBookmarks();

  function onRemove() {
    if (!isLoggedUser) toast.error(FORRBIDEN_MSG);

    remove({ mangaId });
  }

  function onAdd() {
    if (!isLoggedUser) toast.error(FORRBIDEN_MSG);

    add(
      { mangaId, status: bookmarkStatus },
      {
        onSuccess: () => onClose(),
      },
    );
  }

  return {
    isActionPending: isAdding || isRemoving,
    isLoading,
    bookmarkStatus,
    setBookmarkStatus,
    isBooked,
    onRemove,
    onAdd,
  };
}

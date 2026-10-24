import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from './globalState.hook';
import { useBookmarkedManga } from './manga/bookmark/useBookmarkedManga.hook';
import { useAddMangaToBookmarks } from './manga/bookmark/useAddMangaToBookmarks.hook';
import { useRemoveMangaFromBookmarks } from './manga/bookmark/useRemoveMangaFromBookmarks.hook';
import toast from 'react-hot-toast';
import { Dispatch, SetStateAction, useState } from 'react';
import { BookmarkStatus } from '@/types/bookmark.type';

export function useMangaBookmark(
  mangaId: string,
  onClose: () => void,
): {
  isLoading: boolean;
  isActionPending: boolean;
  bookmarkStatus: BookmarkStatus;
  setBookmarkStatus: Dispatch<SetStateAction<BookmarkStatus>>;
  isBookmarked: boolean;
  onRemoveFromBookmark: () => void;
  onAddToBookmark: () => void;
} {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { bookmarkedManga, isLoading } = useBookmarkedManga(mangaId);

  const [bookmarkStatus, setBookmarkStatus] = useState<BookmarkStatus>(
    BookmarkStatus.Planned,
  );

  const isBookmarked: boolean = !!bookmarkedManga?.id;

  const { addMangaToBookmarks, isLoading: isAdding } = useAddMangaToBookmarks();
  const { removeMangaFromBookmarks, isLoading: isRemoving } =
    useRemoveMangaFromBookmarks();

  function onRemoveFromBookmark() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    removeMangaFromBookmarks({ mangaId });
  }

  function onAddToBookmark() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    addMangaToBookmarks(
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
    isBookmarked,
    onRemoveFromBookmark,
    onAddToBookmark,
  };
}

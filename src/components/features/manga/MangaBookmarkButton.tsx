'use client';

import { CancelButton } from '@/components/ui/buttons/CancelButton';
import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import Backdrop from '@/components/ui/containers/Backdrop';
import Popup from '@/components/ui/containers/Popup';
import Selector from '@/components/ui/inputs/Selector';
import Spinner from '@/components/ui/loading/Spinner';
import { bookmarkStatusOptions } from '@/constants/selectorOptions';
import { useAppSelector } from '@/hooks/globalState.hook';
import { useAddMangaToBookmarks } from '@/hooks/manga/useAddMangaToBookmarks.hook';
import { useBookmarkedManga } from '@/hooks/manga/useBookmarkedManga.hook';
import { useRemoveMangaFromBookmarks } from '@/hooks/manga/useRemoveMangaFromBookmarks.hook';
// import { useUpdateBookmarkedManga } from '@/hooks/manga/useUpdateBookmarkedManga.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import { BookmarkStatus } from '@/types/bookmark.type';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { BsBookmarkCheckFill } from 'react-icons/bs';
import { CiBookmarkPlus } from 'react-icons/ci';

const MangaBookmarkButton = () => {
  const mangaId = Number(useParams().mangaId) as number;
  const isLoggedUser = useAppSelector(isLoggedIn);

  const { bookmarkedManga, isLoading } = useBookmarkedManga();
  const isBookmarked: boolean = !!bookmarkedManga?.id;
  const { addMangaToBookmarks, isLoading: isAdding } = useAddMangaToBookmarks();
  const { removeMangaFromBookmarks, isLoading: isRemoving } =
    useRemoveMangaFromBookmarks();
  // const { bookmarkedMangaUpdate, isLoading: isUpdating } =
  // useUpdateBookmarkedManga();

  const isBookmarkActionLoading = isAdding || isRemoving;

  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [bookmarkStatus, setBookmarkStatus] = useState<BookmarkStatus>(
    BookmarkStatus.Planned,
  );

  function handleClosePopup() {
    setIsPopupOpen(false);
  }

  function handleRemoveBookmarkedManga() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    removeMangaFromBookmarks({ mangaId });
  }

  function handleOpenPopup() {
    if (!isLoggedUser) toast.error('أنت غير مسجل الدخول بعد');

    setIsPopupOpen(!isPopupOpen);
  }

  return (
    <>
      {isBookmarked ? (
        <SolidButton
          paddings="px-5"
          className=" text-base md:text-lg h-11"
          background="bg-amber-500"
          onClick={handleRemoveBookmarkedManga}
        >
          <>
            {isLoading ? (
              <Spinner size={24} color="text-white" />
            ) : (
              <BsBookmarkCheckFill size={24} className="text-amber-100" />
            )}
            <span>محفوظ</span>
          </>
        </SolidButton>
      ) : (
        <OutlineButton
          paddings="px-5"
          className="text-base md:text-lg h-11"
          onClick={handleOpenPopup}
        >
          <>
            {isLoading ? (
              <Spinner size={24} color="text-white" />
            ) : (
              <CiBookmarkPlus size={28} />
            )}
            <span>احفظ في لمكتبتي</span>
          </>
        </OutlineButton>
      )}

      {isPopupOpen && isLoggedUser && (
        <Backdrop onClose={handleClosePopup}>
          <Popup>
            <div>
              <h2 className="text-2xl font-bold mb-8 text-center">
                احفظ في مكتبتي
              </h2>
              <Selector
                options={bookmarkStatusOptions}
                selectedValue={bookmarkStatus}
                setSelectedValue={setBookmarkStatus}
              />

              <div className="flex gap-3">
                <button
                  className="bg-primary-500 hover:bg-primary-400 transition duration-200 text-white font-semibold text-lg py-2 w-full rounded-md my-4 flex items-center justify-center cursor-pointer"
                  disabled={isBookmarkActionLoading}
                  onClick={() =>
                    addMangaToBookmarks(
                      { mangaId, status: bookmarkStatus },
                      {
                        onSuccess: () => handleClosePopup(),
                      },
                    )
                  }
                >
                  {isBookmarkActionLoading ? (
                    <Spinner size={24} color="text-white" />
                  ) : (
                    'إضافة إلى مكتبتي'
                  )}
                </button>
                <CancelButton onClose={handleClosePopup} />
              </div>
            </div>
          </Popup>
        </Backdrop>
      )}
    </>
  );
};

export default MangaBookmarkButton;

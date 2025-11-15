'use client';

import { CancelButton } from '@/components/ui/buttons/CancelButton';
import OutlineButton from '@/components/ui/buttons/OutlineButton';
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
      <OutlineButton
        paddings="px-5"
        className="text-base md:text-lg h-11"
        onClick={isBookmarked ? handleRemoveBookmarkedManga : handleOpenPopup}
      >
        {isBookmarked ? (
          <>
            {isLoading ? (
              <Spinner size={24} color="text-white w-5 h-5 md:w-7 md:h-7" />
            ) : (
              <BsBookmarkCheckFill size={24} className=" text-amber-500" />
            )}
            <span>أزل من مكتبتي</span>
          </>
        ) : (
          <>
            {isLoading ? (
              <Spinner size={24} color="text-white  w-5 h-5 md:w-7 md:h-7" />
            ) : (
              <CiBookmarkPlus size={24} />
            )}
            <span>أضف لمكتبتي</span>
          </>
        )}
      </OutlineButton>

      {isPopupOpen && isLoggedUser && (
        <Backdrop onClose={handleClosePopup}>
          <Popup>
            <div>
              <h2 className="text-2xl font-bold mb-8 text-center">
                إضافة إلى مكتبتي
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

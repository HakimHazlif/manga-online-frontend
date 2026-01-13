'use client';

import OutlineButton from '@/components/ui/buttons/OutlineButton';
import PopupButtons from '@/components/ui/buttons/PopupButtons';
import SolidButton from '@/components/ui/buttons/SolidButton';
import Backdrop from '@/components/ui/containers/Backdrop';
import Popup from '@/components/ui/containers/Popup';
import Selector from '@/components/ui/inputs/Selector';
import Spinner from '@/components/ui/loading/Spinner';
import { bookmarkStatusOptions } from '@/constants/selectorOptions';
import { useAppSelector } from '@/hooks/globalState.hook';
import { useBookmark } from '@/hooks/useBookmark';
import { isLoggedIn } from '@/store/slices/user.slice';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { BsBookmarkCheckFill } from 'react-icons/bs';
import { CiBookmarkPlus } from 'react-icons/ci';

const MangaBookmarkButton = ({ mangaId }: { mangaId: number }) => {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const {
    isBookmarked,
    onRemoveFromBookmark,
    onAddToBookmark,
    isLoading,
    isActionPending,
    bookmarkStatus,
    setBookmarkStatus,
  } = useBookmark(mangaId, handleClosePopup);

  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);

  function handleClosePopup() {
    setIsPopupOpen(false);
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
          className="w-full flex justify-center text-base md:text-lg h-11"
          background="bg-amber-500"
          onClick={onRemoveFromBookmark}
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
          className="w-full text-base md:text-lg h-11"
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
                title="اختر الحالة"
                options={bookmarkStatusOptions}
                selectedValue={bookmarkStatus}
                setSelectedValue={setBookmarkStatus}
              />

              <PopupButtons
                onClick={onAddToBookmark}
                onClose={handleClosePopup}
                disabled={isActionPending}
              >
                {isActionPending ? (
                  <Spinner size={24} color="text-white" />
                ) : (
                  'إضافة إلى مكتبتي'
                )}
              </PopupButtons>
            </div>
          </Popup>
        </Backdrop>
      )}
    </>
  );
};

export default MangaBookmarkButton;

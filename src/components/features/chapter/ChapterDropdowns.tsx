'use client';

import Popup from '@/components/ui/containers/Popup';
import CommentsContextProvider from '@/context/CommentsProvider.context';
import { useReader } from '@/context/ReaderProvider.context';
import Comments from '../comment/Comments';
import { Chapter } from '@/types/chapter';
import { CommentableTypes } from '@/types/enums';
import { useClickOutside } from '@/hooks/useClickOutside';

const ChapterDropdowns = ({ chapter }: { chapter: Chapter }) => {
  const {
    commentsPopup,
    settingsPopup,
    commentsPopupRef,
    settingsPopupRef,
    commentsButtonRef,
    settingsButtonRef,
    handleCloseCommentsPopup,
    handleCloseSettingsPopup,
  } = useReader();

  useClickOutside(
    [commentsButtonRef, commentsPopupRef],
    handleCloseCommentsPopup,
  );
  useClickOutside(
    [settingsButtonRef, settingsPopupRef],
    handleCloseSettingsPopup,
  );
  return (
    <>
      {commentsPopup && (
        <div
          className="fixed bottom-0 left-1/2 -translate-x-1/2 z-[1002] md:w-3/4 sm:w-4/5 w-full h-[90vh] flex flex-col"
          ref={commentsPopupRef}
        >
          <Popup
            width="w-full"
            padding="py-4 px-8"
            background="bg-background"
            className="border border-color-6 flex-1 flex flex-col overflow-auto scrollbar-custom-1"
            radius="rounded-tl-xl rounded-tr-xl"
          >
            <CommentsContextProvider>
              <Comments
                itemId={chapter.id}
                category={CommentableTypes.chapters}
                isPopup
              />
            </CommentsContextProvider>
          </Popup>
        </div>
      )}
      {settingsPopup && <></>}
    </>
  );
};

export default ChapterDropdowns;

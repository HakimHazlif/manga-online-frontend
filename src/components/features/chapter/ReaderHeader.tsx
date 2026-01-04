'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import Logo from '@/components/ui/images/Logo';
import ChaptersNavigations from '../page/ChaptersNavigations';
import { FaRegCommentDots } from 'react-icons/fa';
import { IoSettingsOutline } from 'react-icons/io5';
import { useReader } from '@/context/ReaderProvider.context';
import ChapterInfo from './ChapterInfo';
import { Chapter } from '@/types/chapter';
import { useComments } from '@/hooks/comment/useComments.hook';
import { useEffect } from 'react';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { CommentableTypes } from '@/types/enums';

const ReaderHeader = ({
  mangaName,
  chapter,
}: {
  mangaName: string;
  chapter: Chapter;
}) => {
  const {
    readerToggles,
    dispatchToggles,
    setCommentsPopup,
    setSettingsPopup,
    commentsButtonRef,
    settingsButtonRef,
  } = useReader();
  const { commentsCount } = useComments();
  const { setCurrentItemData } = useCommentContext();

  useEffect(() => {
    setCurrentItemData({
      itemId: chapter.id,
      category: CommentableTypes.chapters,
    });
  }, [chapter.id, setCurrentItemData]);

  return (
    <FlexContainer
      role="section"
      jusifyContent="justify-between"
      className={`w-full transition-[height,background-color] duration-400 ease-out fixed padding-x inset-0 z-[1000] ${readerToggles.showHeader ? 'h-18 bg-black/70' : 'h-6'}`}
      onMouseEnter={() => dispatchToggles({ type: 'open-header' })}
      onMouseLeave={() => dispatchToggles({ type: 'close-header' })}
    >
      {readerToggles.showHeader && (
        <>
          <FlexContainer gap="gap-5">
            <Logo />

            <ChapterInfo mangaName={mangaName} chapter={chapter} />
          </FlexContainer>

          <FlexContainer gap="gap-5">
            <ChaptersNavigations />
            <button
              className="cursor-pointer text-gray-300 hover:text-white duration-200 transition-colors relative"
              onClick={() => setCommentsPopup((prev) => !prev)}
              ref={commentsButtonRef}
            >
              <FaRegCommentDots size={28} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full px-1 flex items-center justify-center text-xs">
                {commentsCount}
              </span>
            </button>
            <button
              className="cursor-pointer text-gray-300 hover:text-white duration-200 transition-colors"
              onClick={() => setSettingsPopup((prev) => !prev)}
              ref={settingsButtonRef}
            >
              <IoSettingsOutline size={28} />
            </button>
          </FlexContainer>
        </>
      )}
    </FlexContainer>
  );
};

export default ReaderHeader;

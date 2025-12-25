'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import Logo from '@/components/ui/images/Logo';
import ChaptersNavigations from '../page/ChaptersNavigations';
import { FaRegCommentDots } from 'react-icons/fa';
import { IoSettingsOutline } from 'react-icons/io5';
import { useReader } from '@/context/ReaderProvider.context';
import ChapterInfo from './ChapterInfo';
import { Chapter } from '@/types/chapter';

const ReaderHeader = ({
  mangaName,
  chapter,
}: {
  mangaName: string;
  chapter: Chapter;
}) => {
  const { readerToggles, dispatchToggles } = useReader();

  return (
    <FlexContainer
      role="section"
      jusifyContent="justify-between"
      className={`transition-[height,background-color] duration-400 ease-out fixed padding-x inset-0 z-[500] ${readerToggles.showHeader ? 'h-24 bg-black/70' : 'h-6'}`}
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
            <button className="cursor-pointer text-gray-300 hover:text-white duration-200 transition-colors">
              <FaRegCommentDots size={28} />
            </button>
            <button className="cursor-pointer text-gray-300 hover:text-white duration-200 transition-colors">
              <IoSettingsOutline size={28} />
            </button>
          </FlexContainer>
        </>
      )}
    </FlexContainer>
  );
};

export default ReaderHeader;

'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import Logo from '@/components/ui/images/Logo';
import PageNavigationButtons from '../page/PageNavigationButtons';
import { FaRegCommentDots } from 'react-icons/fa';
import { IoSettingsOutline } from 'react-icons/io5';
import { useReader } from '@/context/ReaderProvider.context';

const ReaderHeader = () => {
  const { readerToggles, dispatchToggles } = useReader();

  return (
    <FlexContainer
      role="section"
      jusifyContent="justify-between"
      className={`overflow-hidden transition-[height] duration-400 ease-out fixed padding-x inset-0 z-[500]  ${readerToggles.showHeader ? 'h-24 bg-black/60' : 'h-6'}`}
      onMouseEnter={() => dispatchToggles({ type: 'open-header' })}
      onMouseLeave={() => dispatchToggles({ type: 'close-header' })}
    >
      {readerToggles.showHeader && (
        <>
          <Logo />

          <PageNavigationButtons />

          <FlexContainer gap="gap-5">
            <button className="">
              <FaRegCommentDots size={28} />
            </button>
            <button>
              <IoSettingsOutline size={28} />
            </button>
          </FlexContainer>
        </>
      )}
    </FlexContainer>
  );
};

export default ReaderHeader;

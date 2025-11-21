'use client';

import SolidButton from '@/components/ui/buttons/SolidButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useReader } from '@/context/ReaderProvider.context';
import Link from 'next/link';
import {
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from 'react-icons/md';
import PageNavigationButtons from '../page/PageNavigationButtons';

const ChapterNavigationButtons = ({
  prevSlug,
  nextSlug,
  hideHorizontalView = false,
}: {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
  hideHorizontalView?: boolean;
}) => {
  const { viewMode } = useReader();

  return (
    <FlexContainer jusifyContent="justify-between" className="pb-8">
      {nextSlug ? (
        <SolidButton>
          <Link href={`../${nextSlug}/1`} className="flex gap-2">
            <MdKeyboardDoubleArrowRight size={16} />
            <span>الفصل التالي</span>
          </Link>
        </SolidButton>
      ) : (
        <div className="w-20"></div>
      )}

      {viewMode === 'horizontal' && !hideHorizontalView && (
        <PageNavigationButtons prevSlug={prevSlug} nextSlug={nextSlug} />
      )}

      {prevSlug ? (
        <SolidButton>
          <Link href={`../${prevSlug}/1`} className="flex gap-2">
            <span>الفصل السابق</span>
            <MdKeyboardDoubleArrowLeft size={16} />
          </Link>
        </SolidButton>
      ) : (
        <div className="w-20"></div>
      )}
    </FlexContainer>
  );
};

export default ChapterNavigationButtons;

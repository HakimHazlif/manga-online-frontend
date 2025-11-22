'use client';

import CircularButton from '@/components/ui/buttons/CircularButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import { useReader } from '@/context/ReaderProvider.context';
import { useRouter } from 'next/navigation';
import { BsViewList } from 'react-icons/bs';
import { PiSlideshow } from 'react-icons/pi';

const ViewModeToggle = () => {
  const router = useRouter();
  const { viewMode, setViewMode } = useReader();

  return (
    <FlexContainer className="bg-surface-2 rounded-full px-2 py-1" gap="gap-1">
      <CircularButton
        onClick={() => {
          setViewMode('vertical');
          router.push('./1');
        }}
        title="قراء عمودية"
      >
        <BsViewList
          size={20}
          className={`${
            viewMode === 'vertical'
              ? 'text-primary-300'
              : 'hover:bg-surface-hover text-color-1'
          }`}
        />
      </CircularButton>
      <CircularButton
        onClick={() => setViewMode('horizontal')}
        title="قراءة أفقية"
      >
        <PiSlideshow
          size={20}
          className={`${
            viewMode === 'horizontal'
              ? 'text-primary-300'
              : 'hover:bg-surface-hover text-color-1'
          }`}
        />
      </CircularButton>
    </FlexContainer>
  );
};

export default ViewModeToggle;

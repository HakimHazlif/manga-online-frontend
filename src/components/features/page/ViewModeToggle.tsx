'use client';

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
      <button
        onClick={() => {
          setViewMode('vertical');
          router.push('./1');
        }}
        className={`px-3 py-2 rounded transition cursor-pointer ${
          viewMode === 'vertical'
            ? 'text-primary-300'
            : 'hover:bg-surface-hover'
        }`}
        title="قراء عمودية"
      >
        <BsViewList size={20} />
      </button>
      <button
        onClick={() => setViewMode('horizontal')}
        className={`px-3 py-2 rounded transition cursor-pointer ${
          viewMode === 'horizontal'
            ? 'text-primary-300'
            : 'hover:bg-surface-hover'
        }`}
        title="قراءة أفقية"
      >
        <PiSlideshow size={20} />
      </button>
    </FlexContainer>
  );
};

export default ViewModeToggle;

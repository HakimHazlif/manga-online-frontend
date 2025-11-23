'use client';

import CircularButton from '@/components/ui/buttons/CircularButton';
import { useReader } from '@/context/ReaderProvider.context';
import { useRouter, useSearchParams } from 'next/navigation';
import { LuGalleryHorizontalEnd, LuGalleryVerticalEnd } from 'react-icons/lu';

const ViewModeToggle = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { viewMode, setViewMode } = useReader();

  function handleViewModeToggle(view: 'vertical' | 'horizontal') {
    const params = new URLSearchParams(searchParams.toString());
    params.set('viewMode', view);
    router.push(`${view === 'vertical' ? './1' : ''}?${params.toString()}`);
    setViewMode(view);
  }

  return (
    <>
      {viewMode === 'horizontal' ? (
        <CircularButton
          onClick={() => handleViewModeToggle('vertical')}
          title="قراء عمودية"
        >
          <LuGalleryHorizontalEnd size={23} className="text-color-1" />
        </CircularButton>
      ) : (
        <CircularButton
          onClick={() => handleViewModeToggle('horizontal')}
          title="قراءة أفقية"
        >
          <LuGalleryVerticalEnd size={23} className="text-color-1" />
        </CircularButton>
      )}
    </>
  );
};

export default ViewModeToggle;

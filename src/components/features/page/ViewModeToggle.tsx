'use client';

import { useReader } from '@/context/ReaderProvider.context';

const ViewModeToggle = () => {
  const { viewMode, handleViewModeToggle } = useReader();

  return (
    <div className="flex flex-col gap-1 items-center ">
      <p className="text-color-1 text-sm text-center w-18">
        قراءة{' '}
        <span className="w-3/4">
          {viewMode === 'horizontal' ? 'أفقية' : 'عمودية'}
        </span>
      </p>
      <button
        className="w-9 h-5 bg-primary-100/80 rounded-full relative overflow-hidden"
        onClick={() =>
          viewMode === 'horizontal'
            ? handleViewModeToggle('vertical')
            : handleViewModeToggle('horizontal')
        }
      >
        <div
          className={`bg-primary-400 h-4 w-4 rounded-full transition-[left] duration-150 ease-in absolute -translate-y-1/2 top-1/2 ${viewMode === 'horizontal' ? 'left-0.5' : 'left-4.5'}`}
        >
          <div className="flex justify-center items-center h-full w-full text-black"></div>
        </div>
      </button>
      {/* {viewMode === 'horizontal' ? (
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
      )} */}
    </div>
  );
};

export default ViewModeToggle;

'use client';

import { useReader } from '@/context/ReaderProvider.context';

const ViewModeToggle = () => {
  const { readerState, dispatchReader } = useReader();

  return (
    <div className="flex flex-col gap-1 items-center ">
      <p className="text-color-1 text-sm text-center w-18">
        قراءة{' '}
        <span className="w-3/4">
          {readerState.viewMode === 'horizontal' ? 'أفقية' : 'عمودية'}
        </span>
      </p>
      <button
        className="w-9 h-5 bg-primary-100/80 rounded-full relative overflow-hidden"
        onClick={() => dispatchReader({ type: 'change-view-mode' })}
      >
        <div
          className={`bg-primary-400 h-4 w-4 rounded-full transition-[left] duration-150 ease-in absolute -translate-y-1/2 top-1/2 ${readerState.viewMode === 'horizontal' ? 'left-0.5' : 'left-4.5'}`}
        >
          <div className="flex justify-center items-center h-full w-full text-black"></div>
        </div>
      </button>
    </div>
  );
};

export default ViewModeToggle;

'use client';

import Heading2 from '@/components/ui/headings/Heading2';

const Error = ({ error, reset }: { error: Error; reset: () => void }) => {
  return (
    <div className="p-6 text-center">
      <Heading2 color="text-red-600" className="mb-4">
        حدث خطأ غير متوقع!
      </Heading2>

      <p className="mb-4">{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600"
      >
        حاول مرة أخرى
      </button>
    </div>
  );
};

export default Error;

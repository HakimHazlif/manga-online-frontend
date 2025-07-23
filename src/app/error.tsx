'use client';

const Error = ({ error, reset }: { error: Error; reset: () => void }) => {
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold mb-4 text-red-600">
        حدث خطأ غير متوقع!
      </h2>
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

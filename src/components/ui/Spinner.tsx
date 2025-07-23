const Spinner = ({ width = 'w-8' }: { width?: string }) => {
  const size = width.split('-')[1];
  const height = `h-${size}`;

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${width} ${height} h-2 animate-spin rounded-full border-4 border-solid border-[#a22a34] border-t-transparent`}
        role="status"
        aria-label="loading"
      />
    </div>
  );
};

export default Spinner;

import { ReactNode } from 'react';

const ArrowButton = ({
  children,
  handleClick,
  disabled = false,
}: {
  children: ReactNode;
  handleClick: () => void;
  disabled?: boolean;
}) => {
  return (
    <button
      className={`p-2 backdrop-blur-sm bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-full duration-300 active:opacity-30 ${
        disabled
          ? 'opacity-30 cursor-not-allowed'
          : 'hover:text-color-1 cursor-pointer'
      }`}
      onClick={handleClick}
      data-testid="arrow-button"
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default ArrowButton;

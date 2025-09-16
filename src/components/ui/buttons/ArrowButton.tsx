import { ReactNode } from 'react';

const ArrowButton = ({
  children,
  handleClick,
}: {
  children: ReactNode;
  handleClick: () => void;
}) => {
  return (
    <button
      className="p-2 bg-transparent backdrop-blur-sm hover:bg-slate-300 dark:hover:bg-slate-700 rounded-full duration-300 cursor-pointer active:opacity-30"
      onClick={handleClick}
      data-testid="arrow-button"
    >
      {children}
    </button>
  );
};

export default ArrowButton;

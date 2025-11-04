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
      className={`p-3 backdrop-blur-sm bg-surface-1 rounded-full duration-300 active:opacity-30 ${
        disabled
          ? 'opacity-30 cursor-not-allowed'
          : 'hover:bg-primary-300 cursor-pointer'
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

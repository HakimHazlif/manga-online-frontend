import { ReactNode } from 'react';
import { CancelButton } from './CancelButton';

const PopupButtons = ({
  children,
  disabled,
  onClick,
  onClose,
}: {
  children: ReactNode;
  disabled: boolean;
  onClick: () => void;
  onClose: () => void;
}) => {
  return (
    <div className="flex gap-3 w-full">
      <button
        className="bg-primary-500 hover:bg-primary-400 transition duration-200 text-white font-semibold text-lg py-2 px-5 w-full rounded-md my-4 flex items-center justify-center cursor-pointer"
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </button>
      <CancelButton onClose={onClose} />
    </div>
  );
};

export default PopupButtons;

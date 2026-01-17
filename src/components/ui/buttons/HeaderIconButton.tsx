import { HTMLAttributes, ReactNode } from 'react';

const HeaderIconButton = ({
  children,
  className = '',
  ...props
}: {
  children: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      className={`h-9 w-9 flex justify-center items-center dark:hover:bg-surface-1/50 hover:bg-surface-1 rounded-full duration-300 transition-colors cursor-pointer hover:text-primary-500 text-color-3 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default HeaderIconButton;

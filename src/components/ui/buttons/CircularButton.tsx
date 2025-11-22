import { ButtonHTMLAttributes, ReactNode } from 'react';

const CircularButton = ({
  children,
  ...props
}: {
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      className="p-2 rounded-full hover:bg-surface-hover cursor-pointer"
      {...props}
    >
      {children}
    </button>
  );
};

export default CircularButton;

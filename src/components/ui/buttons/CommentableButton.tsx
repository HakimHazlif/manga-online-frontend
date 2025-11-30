import { ButtonHTMLAttributes, ReactNode } from 'react';

const CommentableButton = ({
  children,
  ...props
}: { children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      {...props}
      className="flex items-center gap-2 text-color-2 cursor-pointer px-3 py-1.5  rounded-full hover:bg-surface-hover transition-colors duration-200"
    >
      {children}
    </button>
  );
};

export default CommentableButton;

import { ReactNode } from 'react';

const BaseButton = ({
  children,
  className,
  ...props
}: {
  children: ReactNode;
  className: string;
}) => {
  return (
    <button
      className={`font-cairo text-xs py-2 px-3 transition-colors duration-300 text-nowrap rounded-md cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default BaseButton;

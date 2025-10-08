import React, { ReactNode } from 'react';

const Surface = ({
  children,
  width = 'max-w-2xl min-w-md w-full',
  height = '',
  padding = '', // 'p-4' or 'px-2 py-4',
  margin = '', // 'm-4' or 'mx-2 my-4'
  background = 'bg-surface-1',
  border = '', // 'border border-2 border-black'
  radius = 'rounded-xl',
  shadow = 'shadow-md',
  className = 'text-color-1',
  role = 'div',
}: {
  children: ReactNode;
  width?: string;
  height?: string;
  padding?: string;
  margin?: string;
  background?: string;
  border?: string;
  radius?: string;
  shadow?: string;
  className?: string;
  role?: string;
}) => {
  return (
    <div
      className={`${width} ${height} ${background} ${radius} ${shadow} ${padding} ${margin} ${border} ${className}`}
      role={role}
    >
      {children}
    </div>
  );
};

export default Surface;

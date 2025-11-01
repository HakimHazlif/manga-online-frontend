import { ReactNode } from 'react';

const FlexContainer = ({
  children,
  role = 'div',
  direction = 'flex-row',
  gap = 'gap-2',
  alignItems = 'items-center',
  jusifyContent = 'justify-center',
  flexWrap = 'flex-nowrap',
  className = '',
}: {
  children: ReactNode;
  role?: string;
  direction?: string;
  gap?: string;
  alignItems?: string;
  jusifyContent?: string;
  flexWrap?: string;
  className?: string;
}) => {
  return (
    <div
      role={role}
      className={`flex ${direction} ${gap} ${alignItems} ${jusifyContent} ${flexWrap} ${className}`}
    >
      {children}
    </div>
  );
};

export default FlexContainer;

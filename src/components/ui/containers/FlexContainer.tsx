import { Attributes, HTMLAttributes, ReactNode } from 'react';

const FlexContainer = ({
  children,
  role = 'div',
  direction = 'flex-row',
  gap = 'gap-2',
  alignItems = 'items-center',
  jusifyContent = 'justify-center',
  flexWrap = 'flex-nowrap',
  className = '',
  ...props
}: {
  children: ReactNode;
  role?: string;
  direction?: string;
  gap?: string;
  alignItems?: string;
  jusifyContent?: string;
  flexWrap?: string;
  className?: string;
} & HTMLAttributes<HTMLElement>) => {
  return (
    <div
      role={role}
      className={`flex ${direction} ${gap} ${alignItems} ${jusifyContent} ${flexWrap} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default FlexContainer;

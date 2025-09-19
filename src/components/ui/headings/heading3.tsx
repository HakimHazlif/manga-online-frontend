import { ReactNode } from 'react';

const Heading3 = ({
  children,
  className = '',
  color = 'text-color-1',
  fontSize = 'text-lg sm:text-xl md:text-2xl lg:text-3xl',
  fontWidth = 'font-semibold',
  lineHeight = 'leading-snug',
  letterSpacing = 'tracking-tight',
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  fontSize?: string;
  fontWidth?: string;
  lineHeight?: string;
  letterSpacing?: string;
}) => {
  return (
    <h3
      className={`font-cairo ${color} ${fontSize} ${fontWidth}
         ${lineHeight} ${letterSpacing} ${className}`}
    >
      {children}
    </h3>
  );
};

export default Heading3;

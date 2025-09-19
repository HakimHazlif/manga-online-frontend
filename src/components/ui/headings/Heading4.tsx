import { ReactNode } from 'react';

const Heading2 = ({
  children,
  className = 'drop-shadow-md',
  color = 'text-color-1',
  fontSize = 'text-base sm:text-lg md:text-xl lg:text-2xl',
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
    <h4
      className={`font-cairo ${color} ${fontSize} ${fontWidth}
         ${lineHeight} ${letterSpacing} ${className}`}
    >
      {children}
    </h4>
  );
};

export default Heading2;

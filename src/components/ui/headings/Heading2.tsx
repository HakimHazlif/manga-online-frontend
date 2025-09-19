import { ReactNode } from 'react';

const Heading2 = ({
  children,
  className = 'drop-shadow-sm',
  color = 'text-color-1',
  fontSize = 'text-xl sm:text-2xl md:text-3xl lg:text-4xl',
  fontWidth = 'font-bold',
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
    <h2
      className={`font-cairo ${color} ${fontSize} ${fontWidth}
         ${lineHeight} ${letterSpacing} ${className}`}
    >
      {children}
    </h2>
  );
};

export default Heading2;

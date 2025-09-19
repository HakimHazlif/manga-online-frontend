import { ReactNode } from 'react';

const Heading1 = ({
  children,
  className = 'font-cairo mb-3 drop-shadow-md',
  color = 'text-color-1',
  fontSize = 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl',
  fontWidth = 'font-extrabold',
  lineHeight = 'leading-tight',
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
    <h1
      className={`${color} ${fontSize} ${fontWidth}
         ${lineHeight} ${letterSpacing} ${className}`}
    >
      {children}
    </h1>
  );
};

export default Heading1;

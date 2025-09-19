import { ReactNode } from 'react';

const Heading2 = ({
  children,
  className = 'font-cairo mb-3 drop-shadow-sm',
  color = 'text-color-1',
  fontSize = 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl',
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
      className={`${color} ${fontSize} ${fontWidth}
         ${lineHeight} ${letterSpacing} ${className}`}
    >
      {children}
    </h2>
  );
};

export default Heading2;

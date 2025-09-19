import { ReactNode } from 'react';

const Heading2 = ({
  children,
  className = 'font-cairo mb-3 drop-shadow-md',
  color = 'text-color-1',
  fontSize = 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl',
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
      className={`${color} ${fontSize} ${fontWidth}
         ${lineHeight} ${letterSpacing} ${className}`}
    >
      {children}
    </h4>
  );
};

export default Heading2;

import { ReactNode } from 'react';

const Heading3 = ({
  children,
  className = 'font-cairo mb-4',
  color = 'text-color-1',
  fontSize = 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl',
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
      className={`${color} ${fontSize} ${fontWidth}
         ${lineHeight} ${letterSpacing} ${className}`}
    >
      {children}
    </h3>
  );
};

export default Heading3;

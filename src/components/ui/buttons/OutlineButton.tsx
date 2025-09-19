import { ButtonHTMLAttributes, ReactNode } from 'react';
import BaseButton from './BaseButton';

const OutlineButton = ({
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) => {
  return (
    <BaseButton
      {...props}
      className="py-[7px] px-3 border text-color-1 border-primary-400 hover:border-primary-300/20 hover:bg-primary-300/20"
    >
      {children}
    </BaseButton>
  );
};

export default OutlineButton;

import { ButtonHTMLAttributes, ReactNode } from 'react';
import BaseButton from './BaseButton';

const SolidButton = ({
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) => {
  return (
    <BaseButton
      {...props}
      className={`${props.className} py-2 px-3 bg-primary-400 hover:bg-primary-300 text-white`}
    >
      {children}
    </BaseButton>
  );
};

export default SolidButton;

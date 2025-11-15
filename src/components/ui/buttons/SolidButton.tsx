import { ButtonHTMLAttributes, ReactNode } from 'react';
import BaseButton from './BaseButton';

const SolidButton = ({
  children,
  paddings = 'py-2 px-3',
  background = 'bg-primary-400 hover:bg-primary-300',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  paddings?: string;
  background?: string;
}) => {
  return (
    <BaseButton
      {...props}
      className={`${props.className} ${paddings} ${background} text-white`}
    >
      {children}
    </BaseButton>
  );
};

export default SolidButton;

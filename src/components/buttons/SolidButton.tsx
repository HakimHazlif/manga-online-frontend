import { ReactNode } from 'react';
import BaseButton from './BaseButton';

const SolidButton = ({ children, ...props }: { children: ReactNode }) => {
  return (
    <BaseButton
      {...props}
      className="bg-primary-400 hover:bg-primary-300 text-white"
    >
      {children}
    </BaseButton>
  );
};

export default SolidButton;

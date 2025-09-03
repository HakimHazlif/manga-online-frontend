import { ReactNode } from 'react';
import BaseButton from './BaseButton';

const OutlineButton = ({ children, ...props }: { children: ReactNode }) => {
  return (
    <BaseButton
      {...props}
      className="border border-primary-400 hover:bg-primary-300/10"
    >
      {children}
    </BaseButton>
  );
};

export default OutlineButton;

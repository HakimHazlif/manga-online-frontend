import { ReactNode } from 'react';
import BaseButton from './BaseButton';

const OutlineButton = ({ children, ...props }: { children: ReactNode }) => {
  return (
    <BaseButton
      {...props}
      className="py-[7px] px-3 border dark:text-white text-black border-primary-400 hover:border-primary-300/20 hover:bg-primary-300/20"
    >
      {children}
    </BaseButton>
  );
};

export default OutlineButton;

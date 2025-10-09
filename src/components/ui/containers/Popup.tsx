import { ReactNode } from 'react';
import Surface from './Surface';

const Popup = ({ children }: { children: ReactNode }) => {
  return (
    <Surface
      className="text-color-1"
      width="max-w-[500px] min-w-[350px] w-full"
      padding="py-8 sm:px-16 xs:px-8 px-4"
    >
      {children}
    </Surface>
  );
};

export default Popup;

import { ReactNode } from 'react';
import Surface from './Surface';

const Popup = ({
  children,
  width = 'max-w-[500px] min-w-[350px] w-full',
  padding = 'py-8 sm:px-16 xs:px-8 px-4',
}: {
  children: ReactNode;
  width?: string;
  padding?: string;
}) => {
  return (
    <Surface className="text-color-1" width={width} padding={padding}>
      {children}
    </Surface>
  );
};

export default Popup;

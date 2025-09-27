import { ReactNode } from 'react';

const Page = ({
  children,
  className = 'px-2 sm:px-4 md:px-6 lg:px-10 xl:px-20 text-color-1 py-14',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <main className={`${className}`}>{children}</main>;
};

export default Page;

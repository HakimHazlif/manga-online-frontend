import { useAppSelector } from '@/hooks/globalStateHooks';
import { ReactNode } from 'react';
import Spinner from '../Spinner';
import { authStatus } from '@/store/slices/user.slice';

const SubmitionButton = ({ children }: { children: ReactNode }) => {
  const status = useAppSelector(authStatus);
  const isLoading = status === 'loading';

  return (
    <button
      className="bg-primary-500 hover:bg-primary-600 transition duration-200 text-white font-semibold text-lg py-2 w-full rounded-xl my-4 flex items-center justify-center cursor-pointer"
      type="submit"
      disabled={isLoading}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
};

export default SubmitionButton;

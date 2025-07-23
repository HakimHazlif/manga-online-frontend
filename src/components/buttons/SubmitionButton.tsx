import { useAppSelector } from '@/hooks/stateHooks';
import { ReactNode } from 'react';
import Spinner from '../ui/Spinner';
import { authStatus } from '@/lib/features/user.slice';

const SubmitionButton = ({ children }: { children: ReactNode }) => {
  const status = useAppSelector(authStatus);

  const isLoading = status === 'loading';

  return (
    <button
      className="bg-orange-amber text-white font-semibold text-lg py-2 w-full rounded-xl my-4 flex items-center justify-center"
      type="submit"
      disabled={isLoading}
    >
      {isLoading ? <Spinner width="w-3" /> : children}
    </button>
  );
};

export default SubmitionButton;

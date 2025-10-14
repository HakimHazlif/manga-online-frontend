'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import SolidButton from './SolidButton';
import { logout } from '@/services/auth.action';
import { authStatus } from '@/store/slices/user.slice';
import Spinner from '../loading/Spinner';

const LogoutButton = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(authStatus);

  return (
    <SolidButton
      onClick={() => dispatch(logout())}
      className="w-full flex justify-center"
    >
      {status === 'loading' ? (
        <Spinner size={20} color="text-white" />
      ) : (
        'تسجيل الخروج'
      )}
    </SolidButton>
  );
};

export default LogoutButton;

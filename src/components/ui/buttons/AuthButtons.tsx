'use client';

import { useRouter } from 'next/navigation';
import OutlineButton from './OutlineButton';
import SolidButton from './SolidButton';
const AuthButtons = ({ onClose }: { onClose?: () => void }) => {
  const router = useRouter();

  return (
    <div className="flex gap-2">
      <OutlineButton
        onClick={() => {
          router.push('/login');
          if (onClose !== undefined) onClose();
        }}
      >
        تسجيل الدخول
      </OutlineButton>
      <SolidButton
        onClick={() => {
          router.push('/signup');
          if (onClose !== undefined) onClose();
        }}
      >
        إنشاء حساب
      </SolidButton>
    </div>
  );
};

export default AuthButtons;

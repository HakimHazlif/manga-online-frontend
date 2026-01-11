'use client';

import { useRouter } from 'next/navigation';
import OutlineButton from './OutlineButton';
import SolidButton from './SolidButton';
const AuthButtons = () => {
  const router = useRouter();

  return (
    <div className="flex gap-2">
      <OutlineButton onClick={() => router.push('/login')}>
        تسجيل الدخول
      </OutlineButton>
      <SolidButton onClick={() => router.push('/signup')}>
        إنشاء حساب
      </SolidButton>
    </div>
  );
};

export default AuthButtons;

'use client';

import OutlineButton from '../../ui/buttons/OutlineButton';
import SolidButton from '../../ui/buttons/SolidButton';
import ThemeToggle from '../../ui/buttons/ThemeToggle';
import { useAppSelector } from '@/hooks/globalState.hook';
import { isLoggedIn, user } from '@/store/slices/user.slice';
import ProfileBadge from '@/components/features/profile/ProfileBadge';
import { useRouter } from 'next/navigation';

const NavbarAuth = () => {
  const router = useRouter();
  const userData = useAppSelector(user);
  const isUserLoggedIn = useAppSelector(isLoggedIn);

  return (
    <div className="flex gap-3">
      {isUserLoggedIn ? (
        <ProfileBadge />
      ) : (
        <div className="flex gap-3">
          <OutlineButton onClick={() => router.push('/login')}>
            تسجيل الدخول
          </OutlineButton>
          <SolidButton onClick={() => router.push('/signup')}>
            إنشاء حساب
          </SolidButton>
        </div>
      )}
      <ThemeToggle />
    </div>
  );
};

export default NavbarAuth;

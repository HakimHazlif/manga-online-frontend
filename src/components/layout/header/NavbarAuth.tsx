'use client';

import Link from 'next/link';
import OutlineButton from '../../ui/buttons/OutlineButton';
import SolidButton from '../../ui/buttons/SolidButton';
import ThemeToggle from '../../ui/buttons/ThemeToggle';
import { useAppSelector } from '@/hooks/globalStateHooks';
import { isLoggedIn } from '@/store/slices/user.slice';
import ProfileBadge from '@/components/features/profile/ProfileBadge';

const NavbarAuth = () => {
  const isUserLoggedIn = useAppSelector(isLoggedIn);

  return (
    <div className="flex gap-3">
      {isUserLoggedIn ? (
        <ProfileBadge />
      ) : (
        <div className="flex gap-3">
          <OutlineButton>
            <Link href="/login">تسجيل الدخول</Link>
          </OutlineButton>
          <SolidButton>
            <Link href="/signup">إنشاء حساب</Link>
          </SolidButton>
        </div>
      )}
      <ThemeToggle />
    </div>
  );
};

export default NavbarAuth;

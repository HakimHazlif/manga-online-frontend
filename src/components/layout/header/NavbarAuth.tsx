'use client';

import OutlineButton from '../../ui/buttons/OutlineButton';
import SolidButton from '../../ui/buttons/SolidButton';
import ThemeToggle from '../../ui/buttons/ThemeToggle';
import { useAppSelector } from '@/hooks/globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import ProfileBadge from '@/components/features/profile/ProfileBadge';
import { useRouter } from 'next/navigation';
import { FaRegBell } from 'react-icons/fa';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import NotificationButton from '@/components/ui/buttons/NotificationButton';

const NavbarAuth = () => {
  const router = useRouter();
  const isUserLoggedIn: boolean = useAppSelector(isLoggedIn);

  return (
    <div className="flex gap-3">
      {isUserLoggedIn ? (
        <ProfileBadge />
      ) : (
        <div className="flex gap-2">
          <OutlineButton onClick={() => router.push('/login')}>
            تسجيل الدخول
          </OutlineButton>
          <SolidButton onClick={() => router.push('/signup')}>
            إنشاء حساب
          </SolidButton>
        </div>
      )}

      <FlexContainer gap="gap-1">
        <NotificationButton />
        <ThemeToggle.Compact />
      </FlexContainer>
    </div>
  );
};

export default NavbarAuth;

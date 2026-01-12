'use client';

import ThemeToggle from '../../ui/buttons/ThemeToggle';
import { useAppSelector } from '@/hooks/globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import ProfileBadge from '@/components/features/profile/ProfileBadge';
import NotificationButton from '@/components/ui/buttons/NotificationButton';
import NavMenuButton from '@/components/ui/buttons/NavMenuButton';
import AuthButtons from '@/components/ui/buttons/AuthButtons';

const NavbarAuth = () => {
  const isUserLoggedIn: boolean = useAppSelector(isLoggedIn);

  return (
    <div className="flex md:gap-3 sm:gap-1 gap-0">
      {isUserLoggedIn ? (
        <ProfileBadge />
      ) : (
        <div className="max-base:hidden">
          <AuthButtons />
        </div>
      )}

      {!isUserLoggedIn && <NavMenuButton />}
      {isUserLoggedIn && <NotificationButton />}
      <ThemeToggle.Compact />
    </div>
  );
};

export default NavbarAuth;

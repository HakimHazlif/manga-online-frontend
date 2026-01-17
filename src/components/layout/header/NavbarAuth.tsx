'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import ProfileBadge from '@/components/features/profile/ProfileBadge';
import NotificationButton from '@/components/ui/buttons/NotificationButton';
import GuestAvatar from '@/components/ui/images/GuestAvatarButton';
import GuestBadge from '@/components/ui/buttons/GuestBadge';

const NavbarAuth = () => {
  const isUserLoggedIn: boolean = useAppSelector(isLoggedIn);

  return (
    <div className="flex md:gap-3 sm:gap-1 gap-0">
      {isUserLoggedIn && <NotificationButton />}

      {isUserLoggedIn ? <ProfileBadge /> : <GuestBadge />}
      {/* <AuthButtons /> */}

      {/* <ThemeToggle.Compact /> */}
    </div>
  );
};

export default NavbarAuth;

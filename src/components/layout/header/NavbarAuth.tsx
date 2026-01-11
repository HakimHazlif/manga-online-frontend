'use client';

import ThemeToggle from '../../ui/buttons/ThemeToggle';
import { useAppSelector } from '@/hooks/globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import ProfileBadge from '@/components/features/profile/ProfileBadge';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import NotificationButton from '@/components/ui/buttons/NotificationButton';
import NavMenuButton from '@/components/ui/buttons/NavMenuButton';
import AuthButtons from '@/components/ui/buttons/AuthButtons';

const NavbarAuth = () => {
  const isUserLoggedIn: boolean = useAppSelector(isLoggedIn);

  return (
    <div className="flex gap-3">
      {isUserLoggedIn ? (
        <ProfileBadge />
      ) : (
        <div className="max-[59.375rem]:hidden">
          <AuthButtons />
        </div>
      )}

      <FlexContainer gap="sm:gap-1 gap-0">
        {!isUserLoggedIn && <NavMenuButton />}
        <NotificationButton />
        <ThemeToggle.Compact />
      </FlexContainer>
    </div>
  );
};

export default NavbarAuth;

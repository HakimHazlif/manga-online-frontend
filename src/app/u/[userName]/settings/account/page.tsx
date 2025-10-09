'use client';

import AccountInfo from '@/app/u/[userName]/settings/_components/AccountInfo';
import Heading from '@/components/ui/headings/Heading';
import Text from '@/components/ui/text/Text';
import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import AccountSettings from '../_components/AccountSettings';
import OAuthSettingsNotice from '../_components/OAuthSettingsNotice';
import Surface from '@/components/ui/containers/Surface';

const AccountSetteingsPage = () => {
  const userData = useAppSelector(user);
  const isOAuth =
    userData.providerId &&
    userData.authProvider &&
    userData.authProvider !== null;

  return (
    <div>
      <div className="mb-8">
        <Heading.FirstLevel fontSize="text-2xl md:text-3xl" className="mb-2">
          إعدادات الحساب
        </Heading.FirstLevel>
        <Text>قم بإدارة إعدادات حسابك وأمانه</Text>
      </div>

      <Surface width="max-w-full" padding="p-8">
        <AccountInfo />

        {/* <ThemeSettings /> */}

        {isOAuth ? <AccountSettings /> : <OAuthSettingsNotice />}
      </Surface>
    </div>
  );
};

export default AccountSetteingsPage;

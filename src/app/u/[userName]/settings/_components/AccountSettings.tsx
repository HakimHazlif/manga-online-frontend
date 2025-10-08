'use client';

import SingleUserInfo from '@/components/features/profile/SingleUserInfo';
import Surface from '@/components/ui/containers/Surface';
import Heading from '@/components/ui/headings/Heading';
import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';

const AccountSettings = () => {
  const userData = useAppSelector(user);

  return (
    <Surface role="section" width="max-w-full" padding="p-8">
      <Heading.SecondLevel fontSize="text-xl" className="mb-4 m-0">
        تغيير البريد الإلكتروني
      </Heading.SecondLevel>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <SingleUserInfo label="البريد الالكتروني" info={userData.email} />
          <button className="border border-color-4 rounded-md px-5 py-2 hover:bg-surface-hover transition-colors duration-300">
            تغيير البريد الالكتروني
          </button>
        </div>

        <div className="flex items-center justify-between">
          <SingleUserInfo label="كلمة المرور" info="غير كلمة مرورك" />
          <button className="border border-color-4 rounded-md px-5 py-2 hover:bg-surface-hover transition-colors duration-300">
            تغيير كلمة المرور
          </button>
        </div>
        <div></div>
      </div>
    </Surface>
  );
};

export default AccountSettings;

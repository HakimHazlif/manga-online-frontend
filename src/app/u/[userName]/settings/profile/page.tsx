import Surface from '@/components/ui/containers/Surface';
import Heading from '@/components/ui/headings/Heading';
import Text from '@/components/ui/text/Text';
import AvatarSettings from '../_components/AvatarSettings';
import UsernameSettings from '../_components/UsernameSettings';

const ProfileSettingsPage = () => {
  return (
    <div>
      <div className="mb-8">
        <Heading.FirstLevel fontSize="text-2xl md:text-3xl" className="mb-2">
          إعدادات الحساب
        </Heading.FirstLevel>
        <Text>قم بإدارة إعدادات حسابك وأمانه</Text>
      </div>

      <Surface width="max-w-full" padding="p-8">
        <AvatarSettings />

        {/* <UsernameSettings /> */}
      </Surface>
    </div>
  );
};

export default ProfileSettingsPage;

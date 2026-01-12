'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import Avatar from '@/components/ui/images/Avatar';
import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';

const ProfileBadgeDropdwon = () => {
  const { username, email } = useAppSelector(user);

  return (
    <FlexContainer
      gap="gap-3"
      direction="flex-row-reverse"
      jusifyContent="justify-start"
      className="px-4"
    >
      <Avatar.UserAvatar size={3} />
      <div className="text-end">
        <Heading.ThirdLevel
          color="text-color-1"
          fontSize="text-lg"
          fontWidth="font-bold"
        >
          {username}
        </Heading.ThirdLevel>
        <Heading.FourthLevel color="text-color-3" fontSize="text-base">
          {email}
        </Heading.FourthLevel>
      </div>
    </FlexContainer>
  );
};

export default ProfileBadgeDropdwon;

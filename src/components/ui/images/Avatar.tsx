'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import { MemeberUser, User } from '@/types/user';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const Avatar = ({
  user,
  size = 2,
}: {
  user: { avatar: string | null; username: string; providerId?: string | null };
  size?: number;
}) => {
  const { avatar, username, providerId } = user;
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!providerId && avatar)
      setAvatarUrl(`${process.env.SERVER_URL}${avatar}`);
    else setAvatarUrl(avatar);
  }, [avatar, providerId]);

  return (
    <div className="rounded-full overflow-hidden">
      {avatarUrl ? (
        <div
          className="relative"
          style={{
            width: `${size}rem`,
            height: `${size}rem`,
          }}
        >
          <Image
            src={avatarUrl}
            alt={username}
            fill
            className="object-cover object-center"
          />
        </div>
      ) : (
        <div
          className="flex justify-center items-center bg-amber-500 duration-150 transition-all text-color-2 capitalize font-normal"
          style={{
            width: `${size}rem`,
            height: `${size}rem`,
            fontSize: `${size / 2}rem`,
          }}
        >
          {username?.charAt(0)}
        </div>
      )}
    </div>
  );
};

const UserAvatar = ({ size = 2 }: { size?: number }) => {
  const { avatar, username, providerId } = useAppSelector(user);

  return <Avatar user={{ avatar, username, providerId }} size={size} />;
};

const MemberAvatar = ({
  user,
  size = 2,
}: {
  user: MemeberUser;
  size?: number;
}) => {
  const { avatar, username, providerId } = user;

  return <Avatar user={{ avatar, username, providerId }} size={size} />;
};

UserAvatar.displayName = 'UserAvatar';
MemberAvatar.displayName = 'MemberAvatar';

Avatar.UserAvatar = UserAvatar;
Avatar.MemberAvatar = MemberAvatar;

export default Avatar;

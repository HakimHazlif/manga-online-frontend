'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const Avatar = ({ size = 2 }: { size?: number }) => {
  const { avatar, username, providerId } = useAppSelector(user);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!providerId && avatar)
      setAvatarUrl(`http://localhost:8500${avatar}`); // of course that will change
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

export default Avatar;

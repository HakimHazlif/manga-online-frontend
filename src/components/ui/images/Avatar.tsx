'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const Avatar = ({ size = 'w-[2rem] h-[2rem]' }: { size?: string }) => {
  const { avatar, username, providerId } = useAppSelector(user);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!providerId && avatar)
      setAvatarUrl(`http://localhost:8500${avatar}`); // of course that will change
    else setAvatarUrl(avatar);
  }, [avatar, providerId]);

  return (
    <div className={`${size} rounded-full overflow-hidden`}>
      {avatarUrl ? (
        <div className={`${size} relative`}>
          <Image
            src={avatarUrl}
            alt={username}
            fill
            className={`object-cover object-center ${size}`}
          />
        </div>
      ) : (
        <div
          className={`${size} flex justify-center items-center bg-amber-500 duration-150 transition-all text-sm md:text-lg sm:text-base text-color-2 capitalize`}
        >
          {username?.charAt(0)}
        </div>
      )}
    </div>
  );
};

export default Avatar;

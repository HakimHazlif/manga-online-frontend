'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import Image from 'next/image';

const Avatar = ({ size = 'w-[2rem] h-[2rem]' }: { size?: string }) => {
  const { avatar, username } = useAppSelector(user);

  return (
    <div className={`${size} rounded-full overflow-hidden`}>
      {avatar ? (
        <div className={`${size} relative`}>
          <Image
            src={avatar}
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

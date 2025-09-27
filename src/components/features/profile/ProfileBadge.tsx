'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import Image from 'next/image';

const ProfileBadge = () => {
  const { avatar, username } = useAppSelector(user);

  return (
    <button className="flex items-center gap-2 group">
      <div className="sm:w-[27px] sm:h-[27px] w-[25px] h-[25px] rounded-full overflow-hidden ring-2 ring-primary-500">
        {avatar ? (
          <div className="relative sm:w-[27px] sm:h-[27px] w-[25px] h-[25px]">
            <Image
              src={avatar}
              alt={username}
              className="object-cover object-center"
            />
          </div>
        ) : (
          <div className="w-full h-full flex justify-center items-center bg-primary-500 hover:bg-primary-400 duration-150 transition-all text-sm md:text-lg sm:text-base text-color-2 capitalize">
            {username.charAt(0)}
          </div>
        )}
      </div>
      <span className="text-lg font-medium max-sm:hidden group-hover:text-primary-500 duration-150 transition-colors">
        {username}
      </span>
    </button>
  );
};

export default ProfileBadge;

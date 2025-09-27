'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import Image from 'next/image';

const ProfileBadge = () => {
  const { avatar, username } = useAppSelector(user);

  return (
    <button className="flex flex-row-reverse items-center gap-2 group cursor-pointer ml-5 mr-10">
      <div className="w-[22px] h-[22px] rounded-full overflow-hidden ring-2 ring-primary-400">
        {avatar ? (
          <div className="relative w-[22px] h-[22px]">
            <Image
              src={avatar}
              alt={username}
              className="object-cover object-center"
            />
          </div>
        ) : (
          <div className="w-[22px] h-[22px] flex justify-center items-center bg-amber-500 duration-150 transition-all text-sm md:text-lg sm:text-base text-color-2 capitalize">
            {username.charAt(0)}
          </div>
        )}
      </div>
      <span className="max-sm:hidden group-hover:text-primary-500 duration-150 transition-colors text-nowrap text-color-1 font-bold text-xl">
        {username}
      </span>
    </button>
  );
};

export default ProfileBadge;

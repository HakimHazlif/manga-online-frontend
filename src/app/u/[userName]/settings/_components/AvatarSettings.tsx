'use client';

import Avatar from '@/components/ui/images/Avatar';
import { useAppSelector } from '@/hooks/globalState.hook';
import { authStatus, user } from '@/store/slices/user.slice';
import { ChangeEvent, useState } from 'react';

const AvatarSettings = () => {
  const status = useAppSelector(authStatus);
  const userData = useAppSelector(user);
  const [avatarError, setAvatarError] = useState<string>('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target?.files?.[0];

    if (file) {
      console.log(file);
      if (file.size > 25 * 1024 * 1024) {
        setAvatarError('File size must be less than 25MB');
        return;
      }
      const fileName = `avatar-${userData.id}`;
      setAvatarFile(file);
      setAvatarError('');
    }
  }

  return (
    <div className="mb-10 w-full flex items-center gap-4">
      <Avatar size="w-[4rem] h-[4rem]" />

      <div>
        <label
          htmlFor="file-upload"
          className="text-blue-500 font-medium py-2 cursor-pointer text-lg mb-4"
        >
          غير صورتك
        </label>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={status === 'loading'}
        />
        {avatarError ? (
          <p className="text-sm text-strawberry">{avatarError}</p>
        ) : (
          <p className="text-sm text-center text-color-4">
            ارفع صورة لا تزيد عن 25MB
          </p>
        )}
      </div>
    </div>
  );
};

export default AvatarSettings;

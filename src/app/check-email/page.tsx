'use client';

import { user } from '@/lib/features/user.slice';
import { useAppSelector } from '@/hooks/stateHooks';
import Image from 'next/image';

const CheckEmailPage = () => {
  const email = useAppSelector((state) => state.user.email);

  return (
    <main className="flex justify-center items-center h-screen">
      <div className="m-6 rounded-2xl md:p-20 sm:p-10 p-4 shadow-2xl max-w-[700px] bg-[#ebf7ff] text-black  flex justify-center items-center gap-5 flex-col">
        <div className="relative w-32 h-32">
          <Image
            src="/img/check-email.png"
            alt="check email"
            fill
            className="object-cover"
          />
        </div>

        <h1 className="text-3xl font-semibold mb-4">
          تحقق من بريدك الإلكتروني
        </h1>
        <p className="text-gray-600 text-center">
          لقد أرسلنا إليك رسالة في العنوان البريدي{' '}
          <span className="text-black font-semibold">{email}</span> تحتوي على
          رابط تأكيد الحساب. يرجى التحقق من بريدك الإلكتروني ومتابعة التعليمات.
        </p>
      </div>
    </main>
  );
};

export default CheckEmailPage;

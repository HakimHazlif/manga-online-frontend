'use client';

import { useAppSelector } from '@/hooks/stateHooks';
import Wrapper from '@/components/ui/Wrapper';
import ImageContainer from '@/components/ui/ImageContainer';

const CheckEmailPage = () => {
  const email = useAppSelector((state) => state.user.email);

  return (
    <main className="flex justify-center items-center h-screen">
      <Wrapper>
        <ImageContainer
          imgPath="/img/check-email.png"
          alt="check email"
          containerClassName="w-[128px] h-[128px]"
        />

        <h1 className="text-3xl font-semibold mb-4">
          تحقق من بريدك الإلكتروني
        </h1>
        <p className="text-gray-600 text-center">
          لقد أرسلنا إليك رسالة في العنوان البريدي{' '}
          <span className="text-black font-semibold">{email}</span> تحتوي على
          رابط تأكيد الحساب. يرجى التحقق من بريدك الإلكتروني ومتابعة التعليمات.
        </p>
      </Wrapper>
    </main>
  );
};

export default CheckEmailPage;

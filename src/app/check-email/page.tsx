'use client';

import { user } from '@/lib/features/user.slice';
import { useAppSelector } from '@/hooks/stateHooks';

const CheckEmailPage = () => {
  const { email } = useAppSelector(user);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-semibold mb-4">
        📧 تحقق من بريدك الإلكتروني
      </h1>
      <p className="text-gray-600">
        لقد أرسلنا إليك رسالة في {email} تحتوي على رابط تأكيد الحساب. يرجى
        التحقق من بريدك الإلكتروني ومتابعة التعليمات.
      </p>
    </div>
  );
};

export default CheckEmailPage;

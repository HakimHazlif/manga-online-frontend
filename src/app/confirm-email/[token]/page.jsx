'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/hooks/stateHooks';
import { confirmEmail } from '@/lib/actions/auth.action';
import Spinner from '@/components/ui/Spinner';

const ConfirmEmailPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { token } = useParams();
  const { status, error } = useAppSelector((state) => state.user);
  const [count, setCount] = useState(5);


  useEffect(() => {
    if (token && status === 'idle') dispatch(confirmEmail(token));
  }, [token]);

  useEffect(() => {
    let timer;
    if (status === 'succeeded')
      timer = setInterval(() => {
        setCount((count) => count - 1);
      }, 1000);

    return () => clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (count === 0 && status === 'succeeded') router.push('/');
  }, [count, status]);

  if (status === 'loading')
    return (
      <div className="flex flex-col justify-center items-center h-screen gap-10">
        <p className="text-lg ">...جاري تأكيد حسابك</p>
        <Spinner />
      </div>
    );

  if (status === 'failed')
    return (
      <div className="text-center p-6">
        <h1 className="text-2xl font-semibold text-primary-600">
          فشل تأكيد حسابك
        </h1>
        <p className="mt-4">{error}</p>

        <div className="mt-6">
          <p>أعد إرسال بريد الكتروني لتأكيد حسابك</p>
          <button
            className="mt-3 py-2.5 px-5 rounded bg-primary-500 hove:bg-primary-600 duration-200 transition-colors cursor-pointer"
            onClick={() => router.push('/')}
            // don't foreget to add another API to resend other token
          >
            إرسال تأكيد الحساب
          </button>
        </div>
      </div>
    );

  return (
    <div className="text-center p-6">
      <h1 className="text-2xl font-semibold text-primary-600">
        تم تأكيد حسابك بنجاح
      </h1>
      <p className="mt-4">
        سيتم إعادة توجيهك إلى الصفحة الرئيسية خلال {count}{' '}
        {count === 1 ? 'ثانية' : 'ثوان'}...
      </p>
      <div className="mt-6">
        <p>أو توجه حالا إلى الصفحة الرئيسية</p>
        <button
          className="mt-3 py-2.5 px-5 rounded bg-primary-500 hove:bg-primary-600 duration-200 transition-colors cursor-pointer"
          onClick={() => router.push('/')}
        >
          الصفحة الرئيسية
        </button>
      </div>
    </div>
  );
};

export default ConfirmEmailPage;

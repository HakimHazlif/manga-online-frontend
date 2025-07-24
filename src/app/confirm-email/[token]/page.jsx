'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/hooks/stateHooks';
import Spinner from '@/components/ui/Spinner';
import Wrapper from '@/components/ui/Wrapper';
import { FaCheckCircle } from 'react-icons/fa';
import { IoCloseCircle } from 'react-icons/io5';
import { confirmEmail } from '@/lib/actions/auth.action';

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
        <p className="text-xl text-black dark:text-white">
          جاري تأكيد حسابك...
        </p>
        <Spinner size={50} />
      </div>
    );

  const failedVirfied = () => (
    <>
      <IoCloseCircle size={100} className="text-red-500 mb-5" />

      <div className="text-center">
        <h1 className="text-2xl font-semibold">فشل تأكيد حسابك</h1>
        <p className="text-gray-700 text-center">{error}</p>
      </div>

      <div className="mt-4 flex flex-col justify-center items-center">
        <p className="text-gray-700">
          أعد إرسال بريد الكتروني آخر لتأكيد حسابك
        </p>
        <button
          className="mt-3 py-2.5 px-5 text-white rounded bg-primary-500 hover:bg-primary-400 duration-200 transition-colors cursor-pointer"
          onClick={() => router.push('/')}
          // don't foreget to add another API to resend other token
        >
          إعادة الإرسال
        </button>
      </div>
    </>
  );

  const successfulVirfied = () => (
    <>
      <FaCheckCircle size={100} className="text-green-500 mb-5" />

      <div className="text-center">
        <h1 className="text-2xl font-semibold">تم تأكيد حسابك بنجاح</h1>
        <p className="text-gray-700 text-center">
          سيتم إعادة توجيهك إلى الصفحة الرئيسية خلال
          <br />
          {count} {count === 1 ? 'ثانية' : 'ثوان'}
        </p>
      </div>

      <div className="mt-2 flex flex-col justify-center items-center">
        <p className="text-gray-700">أو توجه حالا إلى الصفحة الرئيسية</p>
        <button
          className="mt-3 py-2.5 px-5 text-white rounded bg-primary-500 hover:bg-primary-400 duration-200 transition-colors cursor-pointer"
          onClick={() => router.push('/')}
        >
          الصفحة الرئيسية
        </button>
      </div>
    </>
  );

  return (
    <main className="flex justify-center items-center h-screen">
      <Wrapper>
        {status === 'succeeded' && successfulVirfied()}
        {status === 'failed' && failedVirfied()}
      </Wrapper>
    </main>
  );
};

export default ConfirmEmailPage;

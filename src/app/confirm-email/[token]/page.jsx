'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Spinner from '@/components/ui/Spinner';
import Wrapper from '@/components/ui/containers/Wrapper';
import { FaCheckCircle } from 'react-icons/fa';
import { IoCloseCircle } from 'react-icons/io5';
import { confirmEmail } from '@/services/auth.action';
import Text from '@/components/ui/text/Text';
import SolidButton from '@/components/ui/buttons/SolidButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import Heading from '@/components/ui/headings/Heading';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';

const ConfirmEmailPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { token } = useParams();
  const { status, error } = useAppSelector((state) => state.user);

  useEffect(() => {
    if (token && status === 'idle') dispatch(confirmEmail(token));
  }, [token]);

  if (status === 'loading')
    return (
      <div className="flex flex-col justify-center items-center h-screen gap-10">
        <Text color="text-color-1" fontSize="text-base md:text-lg lg:text-xl">
          جاري تأكيد حسابك...
        </Text>
        <Spinner size={50} />
      </div>
    );

  const failedVirfied = () => (
    <>
      <IoCloseCircle size={100} className="text-red-500 mb-5" />

      <div className="text-center">
        <Heading.FirstLevel>فشل تأكيد حسابك</Heading.FirstLevel>
        <Text className="text-center">{error}</Text>
      </div>

      <div className="mt-4 flex flex-col justify-center items-center">
        <Text>أعد إرسال بريد الكتروني آخر لتأكيد حسابك</Text>
        <SolidButton
          onClick={() => router.push('/')}
          // don't foreget to add another API to resend other token
        >
          إعادة الإرسال
        </SolidButton>
      </div>
    </>
  );

  const successfulVirfied = () => (
    <>
      <FaCheckCircle size={100} className="text-green-500 mb-5" />

      <Heading.FirstLevel>تم تأكيد حسابك بنجاح</Heading.FirstLevel>

      <div className="mt-2 flex flex-col justify-center items-center">
        <Text>عد إلى الصفحة الرئيسية</Text>
        <SolidButton onClick={() => router.push('/')}>
          الصفحة الرئيسية
        </SolidButton>
      </div>
    </>
  );

  return (
    <Page>
      <FlexContainer className="h-screen">
        <Wrapper>
          {status === 'succeeded' && successfulVirfied()}
          {status === 'failed' && failedVirfied()}
        </Wrapper>
      </FlexContainer>
    </Page>
  );
};

export default ConfirmEmailPage;

'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Spinner from '@/components/ui/Spinner';
import Wrapper from '@/components/ui/containers/Wrapper';
import { FaCheckCircle } from 'react-icons/fa';
import { IoCloseCircle } from 'react-icons/io5';
import { confirmEmail, resendSignupToken } from '@/services/auth.action';
import Text from '@/components/ui/text/Text';
import SolidButton from '@/components/ui/buttons/SolidButton';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import Heading from '@/components/ui/headings/Heading';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { authError, authStatus, user } from '@/store/slices/user.slice';

const ConfirmEmailPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const error = useAppSelector(authError) as string | null;
  const status = useAppSelector(authStatus);
  const { email } = useAppSelector(user);

  console.log('Token:', token);
  console.log('Error:', error);
  console.log('Status:', status);

  // if (!token) {
  //   router.push('/');
  // }

  useEffect(() => {
    if (token && status === 'idle') dispatch(confirmEmail(token));
  }, [token, dispatch, status]);

  const loadingState = (
    <div className="flex flex-col justify-center items-center h-screen gap-10">
      <Text color="text-color-1" fontSize="text-base md:text-lg lg:text-xl">
        جاري تأكيد حسابك...
      </Text>
      <Spinner size={50} />
    </div>
  );

  const failedVirfied = (
    <>
      <IoCloseCircle
        size={60}
        className="text-red-500 dark:text-red-600 mb-5"
      />

      <div className="text-center space-y-3">
        <Heading.FirstLevel fontSize="text-xl md:text-2xl lg:text-3xl">
          فشل تأكيد حسابك
        </Heading.FirstLevel>
        <Text className="text-center" fontSize="text-sm">
          {error}
        </Text>
      </div>

      <div className="mt-4 flex flex-col justify-center items-center gap-3">
        <Text>أعد إرسال بريد الكتروني آخر لتأكيد حسابك</Text>
        <SolidButton
          onClick={() => {
            dispatch(resendSignupToken(email))
              .unwrap()
              .then(() => {
                router.push('/check-email');
              });
          }}
        >
          إعادة الإرسال
        </SolidButton>
      </div>
    </>
  );

  const successfulVirfied = (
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
          {status === 'loading' && loadingState}
          {status === 'succeeded' && successfulVirfied}
          {status === 'failed' && failedVirfied}
        </Wrapper>
      </FlexContainer>
    </Page>
  );
};

export default ConfirmEmailPage;

'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import Wrapper from '@/components/ui/containers/Wrapper';
import ImageContainer from '@/components/ui/images/ImageContainer';
import Text from '@/components/ui/text/Text';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import { user } from '@/store/slices/user.slice';

const CheckEmailPage = () => {
  const { email } = useAppSelector(user);

  return (
    <Page>
      <FlexContainer role="section" className="items-center h-screen">
        <Wrapper>
          <ImageContainer
            imgPath="/img/check-email.png"
            alt="check email"
            width="w-[5rem]"
            height="h-[5rem]"
          />

          <h1 className="text-3xl font-semibold mt-4 mb-6">
            تحقق من بريدك الإلكتروني
          </h1>
          <Text className="text-center">
            لقد أرسلنا إليك رسالة في العنوان البريدي{' '}
            <span className="text-color-1 font-semibold">{email}</span> تحتوي
            على رابط تأكيد الحساب.
            <br />
            يرجى التحقق من بريدك الإلكتروني ومتابعة التعليمات.
          </Text>
        </Wrapper>
      </FlexContainer>
    </Page>
  );
};

export default CheckEmailPage;

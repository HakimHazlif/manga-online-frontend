'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import Wrapper from '@/components/ui/containers/Wrapper';
import ImageContainer from '@/components/ui/images/ImageContainer';
import Text from '@/components/ui/text/Text';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';

const CheckEmailPage = () => {
  const email = useAppSelector((state) => state.user.email);

  return (
    <Page>
      <FlexContainer role="section" className="items-center h-screen">
        <Wrapper>
          <ImageContainer imgPath="/img/check-email.png" alt="check email" />

          <h1 className="text-3xl font-semibold mb-4">
            تحقق من بريدك الإلكتروني
          </h1>
          <Text className="text-center">
            لقد أرسلنا إليك رسالة في العنوان البريدي{' '}
            <span className="text-black font-semibold">{email}</span> تحتوي على
            رابط تأكيد الحساب. يرجى التحقق من بريدك الإلكتروني ومتابعة
            التعليمات.
          </Text>
        </Wrapper>
      </FlexContainer>
    </Page>
  );
};

export default CheckEmailPage;

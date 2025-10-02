'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Spinner from '@/components/ui/loading/Spinner';
import Wrapper from '@/components/ui/containers/Wrapper';
import { confirmEmail } from '@/services/auth.action';
import Text from '@/components/ui/text/Text';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { authStatus } from '@/store/slices/user.slice';

const ConfirmEmailPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const token = useParams().token as string | undefined;
  const status = useAppSelector(authStatus);

  useEffect(() => {
    if (token && status === 'idle')
      dispatch(confirmEmail(token))
        .unwrap()
        .then(() => router.push('/email-verification/success'))
        .catch(() => router.push('/email-verification/failed'));
  }, [token, dispatch, status, router]);

  return (
    <Page>
      <FlexContainer className="h-screen">
        <Wrapper>
          <div className="flex flex-col justify-center items-center gap-10">
            <Text
              color="text-color-1"
              fontSize="text-base md:text-lg lg:text-xl"
            >
              جاري تأكيد حسابك...
            </Text>
            <Spinner size={50} />
          </div>
        </Wrapper>
      </FlexContainer>
    </Page>
  );
};

export default ConfirmEmailPage;

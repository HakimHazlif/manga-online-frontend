'use client';

import { useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Spinner from '@/components/ui/loading/Spinner';
import Wrapper from '@/components/ui/containers/Wrapper';
import Text from '@/components/ui/text/Text';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { authStatus } from '@/store/slices/user.slice';
import { AuthApiService } from '@/features/auth/services/auth.api.service';

const ConfirmEmailPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const status = useAppSelector(authStatus);
  const token = useParams().token as string | undefined;
  const params = useParams();
  const process = params.process as string;
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const currentEmail = searchParams.get('currentEmail');

  useEffect(() => {
    if (token && status === 'idle' && process) {
      dispatch(AuthApiService.confirmEmail({ token, process }));
    } else if (status === 'succeeded') {
      router.push(`/email-verification/${process}/success`);
    } else if (status === 'failed') {
      router.push(
        `/email-verification/${process}/failed?email=${email}${currentEmail && process === 'confirm-update-email' ? `&currentEmail=${currentEmail}` : ''}`,
      );
    }
  }, [token, dispatch, status, router, process, currentEmail, email]);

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

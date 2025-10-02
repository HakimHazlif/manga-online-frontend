'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import Spinner from '@/components/ui/loading/Spinner';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { handleOAuthCallback } from '@/services/auth.action';
import { authError, authStatus } from '@/store/slices/user.slice';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BsExclamationCircle } from 'react-icons/bs';

const OAuthCallbackPage = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();
  const error = useAppSelector(authError);
  const status = useAppSelector(authStatus);
  const isAuthenticated = status === 'authorized';

  const [isProcessing, setIsProcessing] = useState<boolean>(true);

  useEffect(() => {
    const processOAuthCallback = async () => {
      const code = searchParams.get('code');
      const state = searchParams.get('state');
      const googleError = searchParams.get('error');
      const provider = searchParams.get('provider');

      if (googleError) {
        console.log('OAuth Error:', googleError);

        setIsProcessing(false);
        router.push(`/login?error=${encodeURIComponent(googleError)}`);

        return;
      }

      if (!code) {
        console.log('No authorization code received');
        setIsProcessing(false);
        router.push('login?error=no_code');

        return;
      }

      let oauthProvider = provider;
      if (!oauthProvider && state) {
        try {
          const stateData = JSON.parse(atob(state));
          oauthProvider = stateData.provider;
        } catch (err) {
          console.error('Failed to parse state:', err);
        }
      }

      if (!oauthProvider) {
        console.log('Provider not specified');
        setIsProcessing(false);
        router.push('login?error=invalid_provider');
        return;
      }

      try {
        await dispatch(
          handleOAuthCallback({ provider: oauthProvider, code, state }),
        ).unwrap();

        setIsProcessing(false);
        router.push('/');
      } catch (err) {
        console.error('OAuth callback failed:', err);
        setIsProcessing(false);
        router.push(`/login?error=${encodeURIComponent(String(err))}`);
      }
    };

    processOAuthCallback();
  }, [searchParams, dispatch, router]);

  useEffect(() => {
    if (isAuthenticated && !isProcessing) router.push('/');
  }, [isAuthenticated, isProcessing, router]);

  return (
    <Page>
      <FlexContainer>
        <div className="text-center">
          {isProcessing ? (
            <>
              <div className="mb-6">
                <Spinner />
              </div>
              <h2 className="text-xl font-semibold text-primary-300 mb-2">
                جاري إتمام تسجيل الدخول...
              </h2>
              <p className="text-color-5">
                الرجاء الانتظار بينما نقوم بإعداد حسابك
              </p>
            </>
          ) : error ? (
            <>
              <div className="mb-6 text-red-500 flex justify-center items-center">
                <BsExclamationCircle size={40} className="" />
              </div>
              <h2 className="text-xl font-semibold text-primary-500 mb-2">
                حدث خطأ
              </h2>
              <p className="text-color-5 mb-4">{error?.toString()}</p>
              <button
                onClick={() => router.push('/login')}
                className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-400 duration-300 transition-colors cursor-pointer "
              >
                العودة لتسجيل الدخول
              </button>
            </>
          ) : null}
        </div>
      </FlexContainer>
    </Page>
  );
};

export default OAuthCallbackPage;

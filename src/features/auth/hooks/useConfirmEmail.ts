'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { authStatus } from '@/store/slices/user.slice';
import { useParams, useSearchParams } from 'next/navigation';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { AuthApiService } from '../services/auth.api.service';
import { shouldBeOneFor } from '@/lib/error/paramsMsg';

export function useConfirmEmail() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const status = useAppSelector(authStatus);
  const params = useParams();
  const { token, process } = params;
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const currentEmail = searchParams.get('currentEmail');

  if (Array.isArray(token)) throw Error(shouldBeOneFor('token'));
  if (Array.isArray(process)) throw Error(shouldBeOneFor('process'));
  useEffect(() => {
    if (token && status === 'idle' && process) {
      dispatch(AuthApiService.confirmEmail({ token, process }));
    } else if (status === 'succeeded') {
      router.replace(`/email-verification/${process}/success`);
    } else if (status === 'failed') {
      router.replace(
        `/email-verification/${process}/failed?email=${email}${currentEmail && process === 'confirm-update-email' ? `&currentEmail=${currentEmail}` : ''}`,
      );
    }
  }, [token, dispatch, status, router, process, currentEmail, email]);
}

'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import { useAppSelector } from '@/hooks/globalState.hook';
import { authError, authStatus } from '@/store/slices/user.slice';
import { useRouter } from 'next/navigation';
import Spinner from '@/components/ui/Spinner';
import { BsExclamationCircle } from 'react-icons/bs';

const ExprementPage = () => {
  const router = useRouter();
  const status = useAppSelector(authStatus);
  const isLoading = status === 'loading';
  const error = 'فشل التسجيل';

  return (
    <Page>
      <FlexContainer>
        <div className="text-center">
          
        </div>
      </FlexContainer>
    </Page>
  );
};

export default ExprementPage;

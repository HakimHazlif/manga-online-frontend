'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import { useAppSelector } from '@/hooks/globalState.hook';
import { authStatus } from '@/store/slices/user.slice';
import { useRouter } from 'next/navigation';

const ExprementPage = () => {
  const status = useAppSelector(authStatus);

  return (
    <Page>
      <FlexContainer>
        <div className="text-center"></div>
      </FlexContainer>
    </Page>
  );
};

export default ExprementPage;

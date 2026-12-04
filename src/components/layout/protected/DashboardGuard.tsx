'use client';

import { isLoggedIn, authStatus } from '@/store/slices/user.slice';
import { useAppSelector } from '@/hooks/globalState.hook';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useEffect, useRef, useState } from 'react';
import Spinner from '@/components/ui/loading/Spinner';
import { useDashboard } from '@/context/dashboardProvider.context';
import { dashboardNavs } from '@/constants/dashboardNavs';
import { usePermissions } from '@/features/permission/hooks/usePermissions';

// TODO: When the user is not logged in, the loading state stays without direcation. Fix it
const DashboardGuard = ({ children }: { children: ReactNode }) => {
  const { allowedPages, setAllowedPages } = useDashboard();
  const { permissions, isLoading, isError } = usePermissions();
  const router = useRouter();
  const pathname = usePathname();
  const isLoggedInState = useAppSelector(isLoggedIn);
  const status = useAppSelector(authStatus);
  const hasSeenSessionRequest = useRef(false);
  const [sessionResolved, setSessionResolved] = useState(false);
  const [permissionsResolved, setPermissionsResolved] = useState(false);

  useEffect(() => {
    if (status === 'loading') {
      hasSeenSessionRequest.current = true;
      return;
    }

    if (status === 'succeeded' || hasSeenSessionRequest.current) {
      setSessionResolved(true);
    }
  }, [status]);

  useEffect(() => {
    if (isLoading) {
      setPermissionsResolved(false);
      return;
    }

    if (isError) {
      setAllowedPages([]);
    } else {
      setAllowedPages(
        dashboardNavs.filter((nav) => permissions.has(nav.permission)),
      );
    }

    setPermissionsResolved(true);
  }, [isError, isLoading, permissions, setAllowedPages]);

  const isPathAllowed = allowedPages.some(({ href }) => {
    if (href === '/dashboard') return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  });

  useEffect(() => {
    if (!sessionResolved || status === 'loading' || isLoading) return;

    if (!isLoggedInState) {
      router.replace('/login');
      return;
    }

    if (permissionsResolved && !isPathAllowed) {
      router.replace('/');
    }
  }, [
    isLoggedInState,
    isPathAllowed,
    permissionsResolved,
    router,
    sessionResolved,
    status,
    isLoading,
  ]);

  if (
    !sessionResolved ||
    status === 'loading' ||
    isLoading ||
    !isLoggedInState ||
    !permissionsResolved ||
    !isPathAllowed
  ) {
    return (
      <main
        className="flex min-h-[60vh] items-center justify-center"
        aria-live="polite"
      >
        <Spinner size={40} />
      </main>
    );
  }

  return children;
};

export default DashboardGuard;

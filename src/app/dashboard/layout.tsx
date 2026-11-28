'use client';

import DashboardRoleGuard from '@/components/layout/protected/DashboardGuard';
import Heading from '@/components/ui/headings/Heading';
import Page from '@/components/ui/containers/Page';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import {
  DashboardProvider,
  useDashboard,
} from '@/context/dashboardProvider.context';

const DashboardLayoutContent = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const { allowedPages } = useDashboard();

  return (
    <DashboardRoleGuard>
      <Page className="px-3 py-6 text-color-1 sm:px-5 md:px-8 lg:px-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 lg:flex-row lg:items-start">
          <aside className="w-full shrink-0 rounded-2xl border border-surface-2 bg-surface-1 p-4 shadow-md lg:sticky lg:top-24 lg:w-64">
            <div className="mb-5 border-b border-surface-2 px-2 pb-4">
              <p className="mb-1 text-sm text-color-3">إدارة الموقع</p>
              <Heading.SecondLevel className="m-0 text-2xl">
                لوحة التحكم
              </Heading.SecondLevel>
            </div>
            <nav aria-label="قائمة لوحة التحكم">
              <ul className="flex gap-2 overflow-x-auto lg:flex-col">
                {allowedPages.map(({ label, href, Icon, available }) => {
                  const active = pathname === href;
                  return (
                    <li key={href} className="shrink-0 lg:w-full">
                      {available ? (
                        <Link
                          href={href}
                          aria-current={active ? 'page' : undefined}
                          className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${active ? 'bg-primary-500/15 font-semibold text-primary-500' : 'text-color-2 hover:bg-surface-hover hover:text-color-1'}`}
                        >
                          <Icon size={19} aria-hidden="true" />
                          {label}
                        </Link>
                      ) : (
                        <span
                          className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-sm text-color-3"
                          aria-disabled="true"
                        >
                          <Icon size={19} aria-hidden="true" />
                          <span>{label}</span>
                          <span className="ms-auto text-xs">قريباً</span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <section className="min-h-[60vh] min-w-0 flex-1 rounded-2xl border border-surface-2 bg-surface-1 p-5 shadow-md sm:p-7">
            {children}
          </section>
        </div>
      </Page>
    </DashboardRoleGuard>
  );
};

const DashboardLayout = ({ children }: { children: ReactNode }) => (
  <DashboardProvider>
    <DashboardLayoutContent>{children}</DashboardLayoutContent>
  </DashboardProvider>
);

export default DashboardLayout;

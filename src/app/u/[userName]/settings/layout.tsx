'use client';

import SettingsSidbar from '@/components/layout/sidebar/SettingsSidbar';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import { ReactNode, useState } from 'react';
import { IoMenu } from 'react-icons/io5';

const SettingsLayout = ({ children }: { children: ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  return (
    <Page>
      <FlexContainer jusifyContent="">
        <div className="relative">
          <button
            className="md:hidden fixed top-[15%] right-4 z-[999] rounded-lg px-3 py-2 text-2xl cursor-pointer border bg-surface-1 border-surface-2 text-color-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="قائمة الإعدادات"
          >
            <span>
              <IoMenu />
            </span>
          </button>

          <SettingsSidbar
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
        </div>

        <div className="flex-1 p-8 max-w-[900px] mx-auto w-full md:p-8 md:pt-20 pt-20 px-4">
          {children}
        </div>

        {isMobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/50 z-[999]"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </FlexContainer>
    </Page>
  );
};

export default SettingsLayout;

'use client';

import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';

const OAuthSettingsNotice = () => {
  const userData = useAppSelector(user);

  const provider = userData.authProvider?.replace(/^./, (c) => c.toUpperCase());

  return (
    <section className="rounded-xl p-6 mb-6 border bg-surface-1 border-surface-2">
      <div className="flex items-start gap-3 p-4 rounded-lg bg-primary-100">
        <span className="text-xl flex-shrink-0">ℹ️</span>
        <div>
          <p className="m-0 mb-2 font-semibold text-primary-700">
            تم تسجيل الدخول عبر {provider}
          </p>
          <p className="m-0 text-sm leading-relaxed text-primary-700">
            لا يمكنك تغيير البريد الإلكتروني أو كلمة المرور لحسابات OAuth. يتم
            إدارة هذه الإعدادات من خلال مزود الخدمة الخاص بك.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OAuthSettingsNotice;

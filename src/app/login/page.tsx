import AuthInfo from '@/components/features/auth/AuthInfo';
import Surface from '@/components/ui/containers/Surface';
import LoginForm from '@/components/ui/forms/LoginForm';
import Link from 'next/link';

const LoginPage = () => {
  return (
    <main className="h-screen w-full flex justify-center items-center">
      <section>
        <Surface className="text-color-1">
          <div className="py-8 sm:px-16 xs:px-8 px-4">
            <AuthInfo isLogin={true} />

            <LoginForm />

            <div className="text-center">
              <p>
                <span>أليس لديك حساب بعد؟</span>{' '}
                <Link
                  href="/signup"
                  className="text-primary-500 font-medium cursor-pointer hover:text-primary-600"
                >
                  أنشيء حسابا
                </Link>{' '}
                <span>الآن</span>
              </p>
            </div>
          </div>
        </Surface>
      </section>
    </main>
  );
};

export default LoginPage;

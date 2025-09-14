import AuthInfo from '@/components/features/auth/AuthInfo';
import LoginForm from '@/components/ui/forms/LoginForm';
import Link from 'next/link';

const LoginPage = () => {
  return (
    <main className="h-screen w-full flex justify-center items-center">
      <section className="xl:[550px] lg:w-[500px] w-[450px] rounded-xl bg-seconday-200 text-white shadow-md">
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
      </section>
    </main>
  );
};

export default LoginPage;

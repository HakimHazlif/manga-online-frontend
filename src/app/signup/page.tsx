import AuthInfo from '@/components/features/auth/AuthInfo';
import Surface from '@/components/ui/containers/Surface';
import SignupForm from '@/components/ui/forms/SignupForm';
import Link from 'next/link';

const SignPage = () => {
  return (
    <main className="h-screen w-full flex justify-center items-center text-gray-500">
      <section>
        <Surface className="text-color-1">
          <div className="py-8 sm:px-16 xs:px-8 px-4">
            <AuthInfo isLogin={false} />

            <SignupForm />

            <div className="text-center">
              <p>
                <span>هل لديك حساب بالفعل؟</span>{' '}
                <Link
                  href="/login"
                  className="text-primary-500 font-medium cursor-pointer hover:text-primary-600"
                >
                  سجل الدخول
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

export default SignPage;

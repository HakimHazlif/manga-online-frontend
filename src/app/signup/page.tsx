import AuthInfo from '@/components/features/auth/AuthInfo';
import AuthWrapper from '@/components/ui/containers/AuthWrapper';
import SignupForm from '@/components/ui/forms/SignupForm';
import Link from 'next/link';

const SignPage = () => {
  return (
    <AuthWrapper>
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
    </AuthWrapper>
  );
};

export default SignPage;

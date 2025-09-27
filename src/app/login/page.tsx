import AuthInfo from '@/components/features/auth/AuthInfo';
import AuthWrapper from '@/components/ui/containers/AuthWrapper';
import LoginForm from '@/components/ui/forms/LoginForm';
import Link from 'next/link';

const LoginPage = () => {
  return (
    <AuthWrapper>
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
    </AuthWrapper>
  );
};

export default LoginPage;

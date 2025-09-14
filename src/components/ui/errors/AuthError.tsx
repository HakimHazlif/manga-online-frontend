import { authError } from '@/lib/features/user.slice';
import { useAppSelector } from '@/hooks/stateHooks';

const AuthError = () => {
  const error = useAppSelector(authError);

  return (
    <div className="w-full bg-red-200 py-4 px-5 rounded">
      <p className="text-red-700 text-center">
        {typeof error === 'string' && error}. رجاء تأكد من معلوماتك وأعد
        المحاولة
      </p>
    </div>
  );
};

export default AuthError;

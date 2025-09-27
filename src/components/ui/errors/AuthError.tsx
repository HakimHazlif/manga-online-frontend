import { authError } from '@/store/slices/user.slice';
import { useAppSelector } from '@/hooks/globalState.hook';

const AuthError = () => {
  const error = useAppSelector(authError);

  return (
    <div className="w-full bg-red-200 py-4 px-5 rounded">
      <p className="text-red-700 text-center leading-relaxed">
        {typeof error === 'string' && error}.
        <br />
        رجاء تأكد من معلوماتك وأعد المحاولة
      </p>
    </div>
  );
};

export default AuthError;

const AuthInfo = ({ isLogin = true }: { isLogin: boolean }) => {
  return (
    <div className="mb-5">
      <h1 className="text-2xl text-center font-medium">
        {isLogin ? 'مرحبا' : 'أنشيء'}{' '}
        <span className="text-primary-600">{isLogin ? 'بعودتك' : 'حسابك'}</span>
      </h1>
      <p className="text-gray-600 text-center mt-2 text-sm">
        {isLogin
          ? 'تمكن من الوصول إلى قوائمك، تقييماتك، وتعليقاتك فقط بضغطة'
          : 'أنشيء حسابا لتبدأ. إنه يستغرق بضع لحظات فقط'}
      </p>
    </div>
  );
};

export default AuthInfo;

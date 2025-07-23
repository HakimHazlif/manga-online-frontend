const AuthInfo = ({ isLogin = true }: { isLogin: boolean }) => {
  return (
    <div className="mb-5">
      <h1 className="text-2xl text-center font-medium">
        {isLogin ? 'Welcome' : 'Create your'}{' '}
        <span className="text-orange-coral">
          {isLogin ? 'back' : 'account'}
        </span>
      </h1>
      <p className="text-gray-600 text-center mt-2 text-sm">
        {isLogin
          ? 'Access your lists, ratings, and reviews in a click'
          : 'Sign up to get started — it only takes a minute'}
      </p>
    </div>
  );
};

export default AuthInfo;

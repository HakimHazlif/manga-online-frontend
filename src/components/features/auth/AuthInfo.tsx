import Heading1 from '@/components/ui/headings/Heading1';
import Text from '@/components/ui/text/Text';

const AuthInfo = ({ isLogin = true }: { isLogin: boolean }) => {
  return (
    <div className="mb-5">
      <Heading1 className="text-center">
        {isLogin ? 'مرحبا' : 'أنشيء'}{' '}
        <span className="text-primary-400">{isLogin ? 'بعودتك' : 'حسابك'}</span>
      </Heading1>
      <Text className="text-center mt-2">
        {isLogin
          ? 'تمكن من الوصول إلى قوائمك، تقييماتك، وتعليقاتك فقط بضغطة'
          : 'أنشيء حسابا لتبدأ. إنه يستغرق بضع لحظات فقط'}
      </Text>
    </div>
  );
};

export default AuthInfo;

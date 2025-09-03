import Link from 'next/link';
import OutlineButton from './buttons/OutlineButton';
import SolidButton from './buttons/SolidButton';

const NavbarAuth = () => {
  return (
    <div className="flex gap-3">
      <OutlineButton>
        <Link href="/login">تسجيل الدخول</Link>
      </OutlineButton>
      <SolidButton>
        <Link href="/signup">إنشاء حساب</Link>
      </SolidButton>
    </div>
  );
};

export default NavbarAuth;

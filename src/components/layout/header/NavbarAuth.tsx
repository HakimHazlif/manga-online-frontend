import Link from 'next/link';
import OutlineButton from '../../ui/buttons/OutlineButton';
import SolidButton from '../../ui/buttons/SolidButton';
import ThemeToggle from '../../ui/buttons/ThemeToggle';

const NavbarAuth = () => {
  return (
    <div className="flex gap-3">
      <div className="flex gap-3">
        <OutlineButton>
          <Link href="/login">تسجيل الدخول</Link>
        </OutlineButton>
        <SolidButton>
          <Link href="/signup">إنشاء حساب</Link>
        </SolidButton>
      </div>
      <ThemeToggle />
    </div>
  );
};

export default NavbarAuth;

import Logo from '@/components/ui/images/Logo';
import Navbar from './Navbar';
import NavbarAuth from './NavbarAuth';
import SearchHeader from './SearchHeader';

const Header = () => {
  return (
    <header className="padding-x py-3 h-full w-full text-base font-bold flex justify-between items-center sm:gap-5 gap-1 header-gradient relative">
      <div className="min-w-[10rem] h-full">
        <Logo />
      </div>

      <div className="w-full mt-1.5 flex justify-end min-[59.375rem]:justify-between items-center gap-20 md:relative z-[100]">
        <Navbar />
        <SearchHeader />
      </div>

      <NavbarAuth />
    </header>
  );
};

export default Header;

import Navbar from './Navbar';
import Logo from './ui/Logo';

const Header = () => {
  return (
    <header className="padding-x h-full w-full flex justify-between items-center gap-20 text-base font-bold">
      <Logo />
      <Navbar />
    </header>
  );
};

export default Header;

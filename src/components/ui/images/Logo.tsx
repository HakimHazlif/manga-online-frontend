import Image from 'next/image';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="relative w-[11rem] h-[2.5rem]">
      <Image src="/logo-dark.png" alt="Logo" fill className="object-contain" />
    </Link>
  );
};

export default Logo;

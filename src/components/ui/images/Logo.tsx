import Image from 'next/image';

const Logo = () => {
  return (
    <div className="relative w-[11rem] h-[2.5rem]">
      <Image src="/logo-dark.png" alt="Logo" fill className="object-contain" />
    </div>
  );
};

export default Logo;

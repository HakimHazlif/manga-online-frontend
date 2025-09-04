import ImageContainer from './ImageContainer';

const Logo = () => {
  return (
    <ImageContainer
      imgPath="/logo-dark.png"
      alt="Logo"
      containerClassName="w-full h-10"
    />
  );
};

export default Logo;

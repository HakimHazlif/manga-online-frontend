import ImageContainer from './ImageContainer';

const Logo = () => {
  return (
    <ImageContainer
      imgPath="/logo-dark.png"
      alt="Logo"
      className="w-40 h-auto"
    />
  );
};

export default Logo;

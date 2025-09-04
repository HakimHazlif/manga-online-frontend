import Image from 'next/image';

const ImageContainer = ({
  imgPath,
  alt,
  containerClassName = '',
}: {
  imgPath: string;
  alt: string;
  containerClassName?: string;
}) => {
  return (
    <div className={`relative ${containerClassName}`}>
      <Image src={imgPath} alt={alt} fill className="object-contain" />
    </div>
  );
};

export default ImageContainer;

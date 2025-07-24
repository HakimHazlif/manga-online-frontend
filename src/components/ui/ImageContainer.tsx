import Image from 'next/image';

const ImageContainer = ({
  imgPath,
  alt,
  size = 128,
}: {
  imgPath: string;
  alt: string;
  size?: number;
}) => {
  const widthAndWeight = `w-[${size}px] h-[${size}px]`;

  return (
    <div className={`relative ${widthAndWeight}`}>
      <Image src={imgPath} alt={alt} fill className="object-cover" />
    </div>
  );
};

export default ImageContainer;

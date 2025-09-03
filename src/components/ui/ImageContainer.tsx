import Image from 'next/image';

const ImageContainer = ({
  imgPath,
  alt,
  width = 128,
  height = 128,
}: {
  imgPath: string;
  alt: string;
  width?: number;
  height?: number;
}) => {
  const widthAndWeight = `w-[${width}px] h-[${height}px]`;

  return (
    <div className={`relative ${widthAndWeight}`}>
      <Image src={imgPath} alt={alt} fill className="object-cover" />
    </div>
  );
};

export default ImageContainer;

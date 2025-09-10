import { getPictureUrlFormat } from '@/utils/getPictureUrlFormat';
import Image from 'next/image';

const HeaderCover = ({
  backdrop,
  alt = 'wanji backdrop',
  height = 'h-[600px]',
}: {
  backdrop: string;
  alt: string;
  height?: string;
}) => {
  return (
    <div className="absolute inset-0 w-full -z-10">
      <div className={`relative ${height} w-full masking`}>
        <Image
          src={getPictureUrlFormat(backdrop)}
          alt={alt}
          fill
          className="object-cover object-center"
        />
      </div>
      <div className="bg-light-mode dark:bg-dark-mode opacity-60 masking h-[600px] w-full absolute inset-0 z-10"></div>
      <div className="bg-light-mode dark:bg-dark-mode opacity-60 masking h-[150px] w-full absolute top-0 right-0 z-10"></div>
    </div>
  );
};

export default HeaderCover;

import { getPictureUrlFormat } from '@/lib/helper';
import { MangaStatus } from '@/types/manga';
import Image from 'next/image';

const MangaPoster = ({
  slug,
  name,
  status,
}: {
  slug: string;
  name: string;
  status: MangaStatus;
}) => {
  let statusColor: string;

  switch (status.label) {
    case 'مستمرة':
      statusColor = 'bg-[#1f72f8]';
      break;
    case 'مكتملة':
      statusColor = 'bg-[#f97727]';
      break;
    case 'متوقفة':
      statusColor = 'bg-[#f41ac1]';
      break;
    default:
      statusColor = 'bg-[#26b413]';
      break;
  }

  return (
    <div className="relative md:w-[236px] md:h-[320px] sm:w-[206.5px] sm:h-[280px] xs:w-[162.25px] xs:h-[220px] w-[125.375px] h-[170px] rounded-md overflow-hidden">
      <Image
        src={getPictureUrlFormat(slug, 'manga')}
        alt={`${name} cover`}
        fill
        className="object-cover rounded-md"
      />
      <div className="absolute top-2 right-2">
        <span
          className={`${statusColor} px-1.5 py-0.5 text-white rounded-md text-xs`}
        >
          {status.label}
        </span>
      </div>
    </div>
  );
};

export default MangaPoster;

import SolidButton from '@/components/ui/buttons/SolidButton';
import Link from 'next/link';
import { CiPlay1 } from 'react-icons/ci';

const ReadChapterButton = ({
  firstChapterLink,
}: {
  firstChapterLink: string;
}) => {
  return (
    <Link href={firstChapterLink}>
      <SolidButton paddings="px-5" className="h-11 text-base md:text-lg">
        <CiPlay1 size={27} />
        <span>ابدأ القراءة</span>
      </SolidButton>
    </Link>
  );
};

export default ReadChapterButton;

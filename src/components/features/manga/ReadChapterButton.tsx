import SolidButton from '@/components/ui/buttons/SolidButton';
import Link from 'next/link';
import { CiPlay1 } from 'react-icons/ci';

const ReadChapterButton = ({
  slug,
  chapterId,
}: {
  slug: string;
  chapterId: number;
}) => {
  return (
    <Link href={`/manga/${slug}/chapters/${chapterId}/1`}>
      <SolidButton paddings="px-5" className="h-11 text-base md:text-lg">
        <CiPlay1 size={27} />
        <span>ابدأ القراءة</span>
      </SolidButton>
    </Link>
  );
};

export default ReadChapterButton;

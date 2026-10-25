'use client';

import SolidButton from '@/components/ui/buttons/SolidButton';
import { useRouter } from 'next/navigation';
import { CiPlay1 } from 'react-icons/ci';

const ReadChapterButton = ({
  firstChapterLink,
}: {
  firstChapterLink: string;
}) => {
  const router = useRouter();

  return (
    <SolidButton
      paddings="xs:px-5 px-2"
      className="w-full flex justify-center text-base md:text-lg h-11"
      onClick={() => router.push(firstChapterLink)}
    >
      <CiPlay1 size={27} />
      <span>ابدأ القراءة</span>
    </SolidButton>
  );
};

export default ReadChapterButton;

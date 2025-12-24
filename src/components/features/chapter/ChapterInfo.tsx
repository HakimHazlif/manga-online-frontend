import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import { Chapter } from '@/types/chapter';
import Link from 'next/link';

const ChapterInfo = ({
  mangaName,
  chapter,
}: {
  mangaName: string;
  chapter: Chapter;
}) => {
  const { number, name } = chapter;
  return (
    <FlexContainer jusifyContent="justify-between" alignItems="items-start">
      <div className="border-r-2 border-primary-400 pr-2">
        <Link href={'../'}>
          <Heading.FirstLevel fontSize="text-xl">
            {mangaName}
          </Heading.FirstLevel>
        </Link>

        <FlexContainer jusifyContent="justify-start">
          <Heading.SecondLevel fontSize="text-base">
            الفصل {number}
            <span>&#58;</span>
          </Heading.SecondLevel>
          <Heading.ThirdLevel fontSize="text-base">{name}</Heading.ThirdLevel>
        </FlexContainer>
      </div>

      {/* <ViewModeToggle /> */}
    </FlexContainer>
  );
};

export default ChapterInfo;

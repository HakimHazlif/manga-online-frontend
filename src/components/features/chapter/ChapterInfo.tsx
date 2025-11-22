import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import Text from '@/components/ui/text/Text';
import { getDateAgoFormat } from '@/lib/helper';
import { Chapter } from '@/types/chapter';
import ViewModeToggle from '@/components/features/page/ViewModeToggle';

const ChapterInfo = ({ chapter }: { chapter: Chapter }) => {
  const { number, name, createdAt } = chapter;
  return (
    <FlexContainer jusifyContent="justify-between" alignItems="items-start">
      <div className="border-r-2 border-primary-400 pr-2 mb-10">
        <FlexContainer jusifyContent="justify-start" className="mb-2">
          <Heading.FirstLevel fontSize="md:text-2xl text-xl">
            الفصل {number}
            <span>&#58;</span>
          </Heading.FirstLevel>
          <Heading.SecondLevel fontSize="md:text-xl text-lg">
            {name}
          </Heading.SecondLevel>
        </FlexContainer>

        <div>
          <Text fontSize="text-sm">{getDateAgoFormat(createdAt)}</Text>
        </div>
      </div>

      <ViewModeToggle />
    </FlexContainer>
  );
};

export default ChapterInfo;

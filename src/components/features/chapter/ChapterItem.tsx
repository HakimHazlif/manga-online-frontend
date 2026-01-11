import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import Text from '@/components/ui/text/Text';
import { getDateAgoFormat, isNewItemExpired } from '@/lib/helper';
import { Chapter } from '@/types/chapter';
import Link from 'next/link';
import { FaDownload } from 'react-icons/fa';

const ChapterItem = ({ chapter }: { chapter: Chapter }) => {
  const isNew = isNewItemExpired(chapter.createdAt);

  return (
    <FlexContainer
      jusifyContent="justify-between"
      className="px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-hover transition-colors cursor-pointer group"
      data-testid="chapter-element"
    >
      <Link href={`../${chapter.slug}/1`} className="flex-1">
        <FlexContainer jusifyContent="" gap="gap-4">
          <div className="w-10 h-8 bg-gradient-to-br from-primary-300 to-primary-500 rounded-lg flex items-center justify-center font-bold text-sm">
            {chapter.number}
          </div>
          <div>
            <Heading.FourthLevel
              fontSize="text-base"
              color="text-color-1 group-hover:text-primary-400"
              className="transition-colors"
            >
              الفصل {chapter?.number}
              {chapter?.name && ':'} {chapter?.name}
            </Heading.FourthLevel>

            <Text fontSize="text-sm">
              {getDateAgoFormat(chapter.createdAt)}
            </Text>
          </div>
        </FlexContainer>
      </Link>

      <div
        className="grid gap-3 items-center"
        style={{
          gridAutoFlow: 'column',
        }}
      >
        {isNew && (
          <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
            جديد
          </span>
        )}

        <div className="px-2">
          <FaDownload size={17} />
        </div>
      </div>
    </FlexContainer>
  );
};

export default ChapterItem;

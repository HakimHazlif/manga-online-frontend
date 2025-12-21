import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import { getDateAgoFormat } from '@/lib/helper';

const CommentHeader = ({
  username,
  createdAt,
}: {
  username: string;
  createdAt: Date;
}) => {
  return (
    <FlexContainer alignItems="items-end" jusifyContent="" className="mt-0.5">
      <Heading.ThirdLevel
        fontSize="text-xl"
        fontWidth="font-semibold"
        color="text-color-1"
      >
        {username}
      </Heading.ThirdLevel>

      <Heading.FourthLevel
        fontSize="text-base"
        color="text-color-4"
        fontWidth="font-normal"
      >
        منذ {getDateAgoFormat(createdAt)}
      </Heading.FourthLevel>
    </FlexContainer>
  );
};

export default CommentHeader;

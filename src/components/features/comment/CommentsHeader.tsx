import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import { useComments } from '@/hooks/comment/useComments.hook';

const CommentsHeader = ({ isPopup = false }: { isPopup?: boolean }) => {
  const { commentsCount } = useComments();
  return (
    <FlexContainer
      jusifyContent=""
      className={`${isPopup ? 'mb-5' : 'mb-10'} text-color-1 border-b border-color-6/50 pb-2`}
      gap="gap-4"
    >
      <Heading.ThirdLevel>تعليقات</Heading.ThirdLevel>
      <div>
        <span className="py-0.5 px-4 rounded-full bg-primary-400 text-white text-base">
          {commentsCount}
        </span>
      </div>
    </FlexContainer>
  );
};

export default CommentsHeader;

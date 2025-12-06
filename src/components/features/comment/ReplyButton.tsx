import CommentableButton from '@/components/ui/buttons/CommentableButton';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { FaRegCommentDots } from 'react-icons/fa';

const ReplyButton = ({ commentId }: { commentId: number }) => {
  const { setOpenCommentField } = useCommentContext();

  return (
    <CommentableButton onClick={() => setOpenCommentField(commentId)}>
      <FaRegCommentDots size={24} />
      <span className="text-sm">رد</span>
    </CommentableButton>
  );
};

export default ReplyButton;

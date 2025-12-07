import CommentableButton from '@/components/ui/buttons/CommentableButton';
import { Dispatch, SetStateAction } from 'react';
import { FaRegCommentDots } from 'react-icons/fa';

const ReplyButton = ({
  handleOpenCommentInput,
}: {
  handleOpenCommentInput: () => void;
}) => {
  return (
    <CommentableButton onClick={handleOpenCommentInput}>
      <FaRegCommentDots size={24} />
      <span className="text-sm">رد</span>
    </CommentableButton>
  );
};

export default ReplyButton;

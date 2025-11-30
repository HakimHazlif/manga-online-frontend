import CommentableButton from '@/components/ui/buttons/CommentableButton';
import { Dispatch, SetStateAction } from 'react';
import { FaRegCommentDots } from 'react-icons/fa';

const ReplyButton = ({
  setOpenCommentField,
}: {
  setOpenCommentField: Dispatch<SetStateAction<boolean>>;
}) => {
  return (
    <CommentableButton onClick={() => setOpenCommentField(true)}>
      <FaRegCommentDots size={24} />
      <span className="text-sm">رد</span>
    </CommentableButton>
  );
};

export default ReplyButton;

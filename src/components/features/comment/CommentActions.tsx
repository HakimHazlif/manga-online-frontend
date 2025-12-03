import FlexContainer from '@/components/ui/containers/FlexContainer';
import CommentReaction from './CommentReaction';
import ReplyButton from './ReplyButton';
import { useState } from 'react';
import CommentForm from '@/components/ui/forms/CommentForm';
import { MemeberUser } from '@/types/user';
import CommentOptions from './CommentOptions';

const CommentActions = ({
  user,
  commentId,
}: {
  user: MemeberUser;
  commentId: number;
}) => {
  const [openCommentField, setOpenCommentField] = useState<boolean>(false);

  return (
    <div className="mt-4 mr-8">
      <FlexContainer jusifyContent="">
        <CommentReaction />
        <ReplyButton setOpenCommentField={setOpenCommentField} />
        <CommentOptions user={user} commentId={commentId} />
      </FlexContainer>

      {openCommentField && (
        <div className="mt-3">
          <CommentForm
            rows={2}
            addCancelButton
            onClose={() => setOpenCommentField(false)}
          />
        </div>
      )}
    </div>
  );
};

export default CommentActions;

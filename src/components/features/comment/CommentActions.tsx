'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import CommentReaction from './CommentReaction';
import ReplyButton from './ReplyButton';
import CommentForm from '@/components/ui/forms/CommentForm';
import { MemeberUser } from '@/types/user';
import CommentOptions from './CommentOptions';
import { useCommentContext } from '@/context/CommentsProvider.context';

const CommentActions = ({
  user,
  commentId,
}: {
  user: MemeberUser;
  commentId: number;
}) => {
  const { openCommentField } = useCommentContext();

  return (
    <div className="mt-4 relative -right-4">
      <FlexContainer jusifyContent="">
        <CommentReaction />
        <ReplyButton />
        <CommentOptions user={user} commentId={commentId} />
      </FlexContainer>

      {openCommentField && (
        <div className="mt-3">
          <CommentForm rows={2} addCancelButton commentId={commentId} isReply />
        </div>
      )}
    </div>
  );
};

export default CommentActions;

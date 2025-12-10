'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import CommentReaction from './CommentReaction';
import ReplyButton from './ReplyButton';
import { MemeberUser } from '@/types/user';
import CommentOptions from './CommentOptions';
import CommentFormik from '@/components/ui/forms/CommentFormik';
import { useCommentContext } from '@/context/CommentsProvider.context';

const CommentActions = ({
  user,
  commentId,
  parentCommentId,
}: {
  user: MemeberUser;
  commentId: number;
  parentCommentId?: number;
}) => {
  const { setOpenCommentField, openCommentField, setCurrentParentCommentId } =
    useCommentContext();

  return (
    <div className="mt-4">
      <FlexContainer jusifyContent="" className="relative -right-2.5">
        <CommentReaction />
        <ReplyButton
          handleOpenCommentInput={() => {
            setOpenCommentField(commentId);
            setCurrentParentCommentId(parentCommentId);
          }}
        />
        <CommentOptions user={user} commentId={commentId} />
      </FlexContainer>

      {openCommentField === commentId && (
        <div className="mt-3">
          <CommentFormik
            rows={2}
            commentId={commentId}
            addCancelButton
            isReply
          />
        </div>
      )}
    </div>
  );
};

export default CommentActions;

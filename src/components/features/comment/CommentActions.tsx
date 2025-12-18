'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import CommentReaction from './CommentReaction';
import ReplyButton from './ReplyButton';
import { MemeberUser } from '@/types/user';
import CommentOptions from './CommentOptions';
import CommentFormik from '@/components/ui/forms/CommentFormik';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { ReactionResponse } from '@/types/comment';

const CommentActions = ({
  user,
  commentId,
  userReact,
  parentCommentId,
  isHidden = false,
}: {
  user: MemeberUser;
  commentId: number;
  userReact: ReactionResponse | undefined;
  parentCommentId?: number;
  isHidden?: boolean;
}) => {
  const { setOpenCommentField, openCommentField, setCurrentParentCommentId } =
    useCommentContext();

  return (
    <div className="mt-4">
      <FlexContainer jusifyContent="" className="relative -right-2.5">
        <CommentReaction
          commentId={commentId}
          parentCommentId={parentCommentId}
          userReact={userReact}
        />
        <ReplyButton
          handleOpenCommentInput={() => {
            setOpenCommentField(commentId);
            setCurrentParentCommentId(parentCommentId);
          }}
        />
        <CommentOptions
          user={user}
          commentId={commentId}
          parentCommentId={parentCommentId}
          isHidden={isHidden}
        />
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

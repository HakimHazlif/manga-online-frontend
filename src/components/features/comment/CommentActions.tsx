'use client';

import FlexContainer from '@/components/ui/containers/FlexContainer';
import CommentReaction from './CommentReaction';
import ReplyButton from './ReplyButton';
import { MemeberUser } from '@/types/user';
import CommentOptions from './CommentOptions';

const CommentActions = ({
  user,
  commentId,
}: {
  user: MemeberUser;
  commentId: number;
}) => {
  return (
    <div className="mt-4 relative -right-4">
      <FlexContainer jusifyContent="">
        <CommentReaction />
        <ReplyButton commentId={commentId} />
        <CommentOptions user={user} commentId={commentId} />
      </FlexContainer>
    </div>
  );
};

export default CommentActions;

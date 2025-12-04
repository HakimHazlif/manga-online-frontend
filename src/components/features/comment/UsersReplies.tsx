'use client';

import { useCommentReplies } from '@/hooks/reply/useCommentReplies.hook';
import UserReply from './UserReply';

const UsersReplies = ({ commentId }: { commentId: number }) => {
  const { replies } = useCommentReplies(commentId);

  return (
    <div>
      {replies?.map((reply) => (
        <UserReply key={reply.id} reply={reply} />
      ))}
    </div>
  );
};

export default UsersReplies;

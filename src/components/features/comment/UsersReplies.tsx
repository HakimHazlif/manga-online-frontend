'use client';

import { useCommentReplies } from '@/hooks/comment/useCommentReplies.hook';
import UserComment from './UserComment';

const UsersReplies = ({ commentId }: { commentId: number }) => {
  const { replies } = useCommentReplies(commentId);

  return (
    <div>
      {replies?.map((reply) => (
        <UserComment key={reply.id} comment={reply} />
      ))}
    </div>
  );
};

export default UsersReplies;

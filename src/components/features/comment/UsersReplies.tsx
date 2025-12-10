'use client';

import { useCommentReplies } from '@/hooks/comment/useCommentReplies.hook';
import UserComment from './UserComment';

const UsersReplies = ({ commentId }: { commentId: number }) => {
  const { replies } = useCommentReplies(commentId);

  return (
    <div className="flex flex-col gap-6">
      {replies?.map((reply, index) => (
        <UserComment
          key={reply.id}
          comment={reply}
          parentCommentId={commentId}
          depth={1}
          isLast={replies.length - 1 === index}
        />
      ))}
    </div>
  );
};

export default UsersReplies;

'use client';

import { useCommentReplies } from '@/features/comment/hooks/useCommentReplies.hook';
import UserComment from './UserComment';
import LoadingUserComment from '@/components/ui/loading/LoadingUserComment';

const UsersReplies = ({ commentId }: { commentId: string }) => {
  const { replies, repliesCount, isLoading } = useCommentReplies(commentId);

  return (
    <div className="flex flex-col gap-6 mt-4">
      {isLoading
        ? Array.from({ length: 3 }, (_, i) => i).map((sk) => (
            <LoadingUserComment key={sk} />
          ))
        : replies?.map((reply, index) => (
            <UserComment
              key={reply.id}
              comment={reply}
              parentCommentId={commentId}
              depth={1}
              isLast={repliesCount - 1 === index}
            />
          ))}
    </div>
  );
};

export default UsersReplies;

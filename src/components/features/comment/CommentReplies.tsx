import { Reply } from '@/types/comment';
import UserReply from './UserReply';

const CommentReplies = ({ replies }: { replies: Reply[] }) => {
  return (
    <div>
      {replies?.map((reply) => (
        <UserReply key={reply.id} reply={reply} />
      ))}
    </div>
  );
};

export default CommentReplies;

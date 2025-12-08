import Avatar from '@/components/ui/images/Avatar';
import Text from '@/components/ui/text/Text';
import { Comment } from '@/types/comment';
import CommentActions from './CommentActions';
import CommentImagesDisplay from './CommentImagesDisplay';
import CommentHeader from './CommentHeader';
import CommentReplies from './CommentReplies';

const UserComment = ({ comment }: { comment: Comment }) => {
  const { user, createdAt, content, id, images, repliesCount } = comment;

  return (
    <div className="grid grid-cols-[2.2rem_1fr] items-start gap-2 mb-10">
      <div className="flex items-center">
        <Avatar.MemberAvatar user={user} size={2} />
      </div>
      <div>
        <CommentHeader username={user?.username} createdAt={createdAt} />

        <div className="mt-4">
          <Text
            color="text-color-1"
            fontSize="text-base"
            className="whitespace-pre-wrap"
          >
            {content}
          </Text>
        </div>

        {images?.length > 0 && <CommentImagesDisplay images={images} />}
        <CommentActions user={user} commentId={id} />

        {repliesCount > 0 && (
          <CommentReplies repliesCount={repliesCount} commentId={id} />
        )}
      </div>
    </div>
  );
};

export default UserComment;

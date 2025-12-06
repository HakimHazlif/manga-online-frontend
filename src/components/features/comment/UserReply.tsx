import Avatar from '@/components/ui/images/Avatar';
import Text from '@/components/ui/text/Text';
import { Reply } from '@/types/comment';
import CommentImagesDisplay from './CommentImagesDisplay';
import CommentHeader from './CommentHeader';
import CommentActions from './CommentActions';

const UserReply = ({ reply }: { reply: Reply }) => {
  const { user, createdAt, content, images, id } = reply;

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

        {/* I must to use other component for reply that opens CommentForm in the parent comment and uses the user tag */}
        <CommentActions user={user} commentId={id} />
      </div>
    </div>
  );
};

export default UserReply;

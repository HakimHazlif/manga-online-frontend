import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import Avatar from '@/components/ui/images/Avatar';
import Text from '@/components/ui/text/Text';
import { getDateAgoFormat } from '@/lib/helper';
import { Comment } from '@/types/comment';
import CommentReplies from './CommentReplies';
import CommentActions from './CommentActions';

const UserComment = ({ comment }: { comment: Comment }) => {
  return (
    <div>
      <div className="grid grid-cols-[2.2rem_1fr] items-start gap-2">
        <div className="flex items-center">
          <Avatar.MemberAvatar user={comment.user} size={2} />
        </div>
        <div>
          <FlexContainer
            alignItems="items-end"
            jusifyContent=""
            className="mt-0.5"
          >
            <Heading.ThirdLevel
              fontSize="text-xl"
              fontWidth="font-semibold"
              color="text-color-1"
            >
              {comment.user.username}
            </Heading.ThirdLevel>

            <Heading.FourthLevel
              fontSize="text-base"
              color="text-color-4"
              fontWidth="font-normal"
            >
              {getDateAgoFormat(comment.createdAt)}
            </Heading.FourthLevel>
          </FlexContainer>

          <div className="mt-4">
            <Text color="text-color-1" fontSize="text-base">
              {comment.content}
            </Text>
          </div>
        </div>
      </div>

      <CommentActions />

      <CommentReplies replies={comment.replies} />
    </div>
  );
};

export default UserComment;

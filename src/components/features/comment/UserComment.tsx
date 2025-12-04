import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import Avatar from '@/components/ui/images/Avatar';
import Text from '@/components/ui/text/Text';
import { getDateAgoFormat } from '@/lib/helper';
import { Comment } from '@/types/comment';
import CommentActions from './CommentActions';
import CommentImagesDisplay from './CommentImagesDisplay';

const UserComment = ({ comment }: { comment: Comment }) => {
  const { user, createdAt, content, id, images } = comment;

  return (
    <div className="mb-10">
      <div className="grid grid-cols-[2.2rem_1fr] items-start gap-2">
        <div className="flex items-center">
          <Avatar.MemberAvatar user={user} size={2} />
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
              {user.username}
            </Heading.ThirdLevel>

            <Heading.FourthLevel
              fontSize="text-base"
              color="text-color-4"
              fontWidth="font-normal"
            >
              {getDateAgoFormat(createdAt)}
            </Heading.FourthLevel>
          </FlexContainer>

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
        </div>
      </div>

      <CommentActions user={user} commentId={id} />

      {/* <CommentReplies replies={replies} /> */}
    </div>
  );
};

export default UserComment;

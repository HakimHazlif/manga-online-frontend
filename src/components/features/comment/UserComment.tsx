import Avatar from '@/components/ui/images/Avatar';
import Text from '@/components/ui/text/Text';
import { Comment } from '@/types/comment';
import CommentActions from './CommentActions';
import CommentImagesDisplay from './CommentImagesDisplay';
import CommentHeader from './CommentHeader';
import CommentReplies from './CommentReplies';
import { useState } from 'react';
import { useCommentContext } from '@/context/CommentsProvider.context';

const UserComment = ({
  comment,
  depth = 0,
  isLast = false,
}: {
  comment: Comment;
  depth?: number;
  isLast?: boolean;
}) => {
  const [showReplies, setShowReplies] = useState<boolean>(false);
  const { openCommentField } = useCommentContext();

  const { user, createdAt, content, id, images, repliesCount } = comment;
  const threadLineColor = 'dark:border-gray-700 border-gray-300';

  return (
    <div className="relative">
      {depth > 0 && (
        <>
          {/* this vertical line. they are necessary lines to covers the gaps that the main line doesn't (h-[calc(100%-50%)])*/}
          <div
            className={`absolute ${threadLineColor} border-l-2 -right-[30px] -top-[7rem] ${isLast && openCommentField === id ? 'h-[calc(100%-55%)]' : 'h-full'}`}
          ></div>

          {/* the horizontal line for children avatars */}
          <div
            className={`absolute ${threadLineColor} border-b-2 border-r-2 -right-[30px] top-0 w-7.5 h-4.5 rounded-br-xl`}
          ></div>

          {/* this line covers the gaps of flex box between the comments */}
          {!isLast && (
            <div
              className={`absolute ${threadLineColor} border-l-2 -right-[30px] -top-[5rem] h-full`}
            ></div>
          )}
        </>
      )}
      {repliesCount > 0 && (
        // The main line. It's the solution to expand the line for event of the open reply field
        <div
          className={`absolute ${threadLineColor} border-l-2 right-3.5 top-0 ${!showReplies ? 'h-[calc(100%-20px)]' : 'h-[calc(100%-50%)]'} z-20`}
        ></div>
      )}
      <div className="flex-1">
        <div className="flex gap-3">
          <div className="flex-shrink-0 relative z-50">
            <Avatar.MemberAvatar user={user} size={2} />
          </div>

          <div className="flex-1 min-w-0">
            {/* <div className="px-6 py-4 bg-surface-3 rounded-xl"> */}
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
            {/* </div> */}

            {repliesCount > 0 && (
              <CommentReplies
                repliesCount={repliesCount}
                commentId={id}
                showReplies={showReplies}
                setShowReplies={setShowReplies}
                threadLineColor={threadLineColor}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserComment;

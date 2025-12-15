import Avatar from '@/components/ui/images/Avatar';
import Text from '@/components/ui/text/Text';
import { Comment } from '@/types/comment';
import CommentActions from './CommentActions';
import CommentImagesDisplay from './CommentImagesDisplay';
import CommentHeader from './CommentHeader';
import CommentReplies from './CommentReplies';
import { useState } from 'react';
import CommentThread from '@/components/ui/lines/CommentThread';
import { useCommentContext } from '@/context/CommentsProvider.context';
import UpdateCommentFormik from '@/components/ui/forms/UpdateCommentFormik';

const UserComment = ({
  comment,
  depth = 0,
  isLast = false,
  parentCommentId,
}: {
  comment: Comment;
  depth?: number;
  isLast?: boolean;
  parentCommentId?: number;
}) => {
  const [showReplies, setShowReplies] = useState<boolean>(false);
  const { openCommentUpdate } = useCommentContext();
  const { user, createdAt, content, id, images, repliesCount, status } =
    comment;
  const threadLineColor = 'dark:border-gray-700 border-gray-300';

  return (
    <div className="relative">
      <CommentThread
        depth={depth}
        isLast={isLast}
        threadLineColor={threadLineColor}
      />

      <div className="flex-1 relative">
        {status === 'hidden' && (
          <div className="absolute inset-0 w-full h-full bg-background/30 z-[70]"></div>
        )}

        <div className="flex gap-3">
          <div className="flex-shrink-0 relative">
            <Avatar.MemberAvatar
              user={user}
              size={2}
              className="z-50 relative"
            />

            {repliesCount > 0 && (
              <div
                className={`absolute ${threadLineColor} border-l-2 right-3.5 top-0 h-full z-10`}
              ></div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            {/* <div className="px-6 py-4 bg-surface-3 rounded-xl"> */}
            <CommentHeader username={user?.username} createdAt={createdAt} />

            {openCommentUpdate === comment?.id ? (
              <>
                <UpdateCommentFormik commentId={comment.id} />
              </>
            ) : (
              <>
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
                <CommentActions
                  user={user}
                  commentId={id}
                  parentCommentId={parentCommentId}
                  isHidden={status === 'hidden'}
                />
              </>
            )}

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

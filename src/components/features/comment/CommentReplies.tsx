'use client';

import { Dispatch, SetStateAction } from 'react';
import UsersReplies from './UsersReplies';
import ShowRepliesThread from '@/components/ui/lines/ShowRepliesThread';
import { useCommentReplies } from '@/hooks/comment/useCommentReplies.hook';
import { getMorphologyExpression } from '@/lib/helper';

const CommentReplies = ({
  repliesCount,
  commentId,
  showReplies,
  setShowReplies,
}: {
  repliesCount: number;
  commentId: number;
  showReplies: boolean;
  setShowReplies: Dispatch<SetStateAction<boolean>>;
}) => {
  const { hasNextPage, isFetchingNextPage, fetchNextPage, remainingReplies } =
    useCommentReplies(commentId);

  return (
    <div className="relative">
      {showReplies && <UsersReplies commentId={commentId} />}

      {!showReplies && (
        <div className="mt-4 relative">
          <>
            <button
              onClick={() => setShowReplies(true)}
              className="cursor-pointer text-color-2 hover:text-color-1 hover:underline relative z-[70]"
            >
              {repliesCount === 1 ? 'عرض رد واحد' : 'عرض الردود'} (
              {repliesCount})
            </button>

            <ShowRepliesThread />
          </>
        </div>
      )}

      {hasNextPage && (
        <div className="mt-4 relative">
          <>
            <button
              onClick={() => fetchNextPage()}
              className="cursor-pointer text-color-2 hover:text-color-1 hover:underline relative z-[70]"
            >
              {isFetchingNextPage
                ? 'جاري تحميل المزيد...'
                : ` عرض المزيد من التعليقات (${getMorphologyExpression(remainingReplies, 'تعليق', 'تعليقين', 'تعليقات')})`}
            </button>

            <ShowRepliesThread />
          </>
        </div>
      )}
    </div>
  );
};

export default CommentReplies;

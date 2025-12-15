'use client';

import { Dispatch, SetStateAction } from 'react';
import UsersReplies from './UsersReplies';
import ShowRepliesThread from '@/components/ui/lines/ShowRepliesThread';

const CommentReplies = ({
  repliesCount,
  commentId,
  showReplies,
  setShowReplies,
  threadLineColor,
}: {
  repliesCount: number;
  commentId: number;
  showReplies: boolean;
  setShowReplies: Dispatch<SetStateAction<boolean>>;
  threadLineColor: string;
}) => {
  return (
    <div className="relative mt-4">
      {!showReplies && (
        <>
          <button
            onClick={() => setShowReplies(true)}
            className="cursor-pointer text-color-2 hover:text-color-1 hover:underline relative z-[70]"
          >
            {repliesCount === 1 ? 'عرض رد واحد' : 'عرض الردود'} ({repliesCount})
          </button>

          <ShowRepliesThread threadLineColor={threadLineColor} />
        </>
      )}

      {showReplies && <UsersReplies commentId={commentId} />}
    </div>
  );
};

export default CommentReplies;

'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import UsersReplies from './UsersReplies';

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
  return (
    <div className="relative mt-4">
      {!showReplies && (
        <>
          <button
            onClick={() => setShowReplies(true)}
            className="cursor-pointer hover:underline"
          >
            {repliesCount === 1 ? 'عرض رد واحد' : 'عرض الردود'} ({repliesCount})
          </button>

          {/* horizonal line for above button */}
          <div className="absolute border-gray-300 border-b border-r -right-7.5 bottom-2 w-6 h-4.5 rounded-br-xl"></div>
        </>
      )}

      {showReplies && <UsersReplies commentId={commentId} />}
    </div>
  );
};

export default CommentReplies;

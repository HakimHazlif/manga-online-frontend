'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import UsersReplies from './UsersReplies';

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
            className="cursor-pointer hover:underline"
          >
            {repliesCount === 1 ? 'عرض رد واحد' : 'عرض الردود'} ({repliesCount})
          </button>

          {/* horizonal line for above button */}
          <div
            className={`absolute ${threadLineColor} border-b-2 border-r-2 -right-7.5 bottom-2 w-6 h-4.5 rounded-br-xl`}
          ></div>
        </>
      )}

      {showReplies && <UsersReplies commentId={commentId} />}
    </div>
  );
};

export default CommentReplies;

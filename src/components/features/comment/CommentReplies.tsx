'use client';

import { useState } from 'react';
import UsersReplies from './UsersReplies';

const CommentReplies = ({
  repliesCount,
  commentId,
}: {
  repliesCount: number;
  commentId: number;
}) => {
  const [showReplies, setShowReplies] = useState<boolean>(false);

  return (
    <div className="mt-4">
      {!showReplies && (
        <button
          onClick={() => setShowReplies(true)}
          className="cursor-pointer hover:underline"
        >
          {repliesCount === 1 ? 'عرض رد واحد' : 'عرض الردود'} ({repliesCount})
        </button>
      )}

      {showReplies && <UsersReplies commentId={commentId} />}
    </div>
  );
};

export default CommentReplies;

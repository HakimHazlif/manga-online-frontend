'use client';

import { useState } from 'react';
import ReactionPopup from './ReactionPopup';
import ReactionButton from './ReactionButton';
import { Reactions } from '@/types/comment';

const CommentReaction = () => {
  const [userReact, setUserReaction] = useState<Reactions | null>(null);
  const [openReactions, setOpenReaction] = useState<boolean>(false);

  return (
    <div className="mt-4 relative z-[100]">
      <ReactionButton
        userReact={userReact}
        setUserReaction={setUserReaction}
        setOpenReaction={setOpenReaction}
      />

      {openReactions && (
        <ReactionPopup
          setOpenReaction={setOpenReaction}
          setUserReaction={setUserReaction}
        />
      )}
    </div>
  );
};

export default CommentReaction;

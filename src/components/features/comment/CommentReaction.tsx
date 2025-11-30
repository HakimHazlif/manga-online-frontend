'use client';

import { useEffect, useState } from 'react';
import { IconType } from 'react-icons';
import { AiFillLike, AiOutlineLike } from 'react-icons/ai';
import {
  BsEmojiGrinFill,
  BsFillEmojiAngryFill,
  BsFillEmojiSurpriseFill,
  BsFillEmojiTearFill,
} from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa';
import ReactionPopup from './ReactionPopup';
import ReactionButton from './ReactionButton';

export type Reactions = 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';

export type ReactionType = {
  name: Reactions;
  arabicName: string;
  Icon: IconType;
  iconColor: string;
};

export const reactions: ReactionType[] = [
  {
    name: 'like',
    arabicName: 'أعجبني',
    Icon: AiFillLike,
    iconColor: 'oklch(62.3% 0.214 259.815)',
  },
  {
    name: 'love',
    arabicName: 'أحببته',
    Icon: FaHeart,
    iconColor: '#fb2c36',
  },
  {
    name: 'haha',
    arabicName: 'أضحكني',
    Icon: BsEmojiGrinFill,
    iconColor: 'oklch(79.5% 0.184 86.047)',
  },
  {
    name: 'wow',
    arabicName: 'واو',
    Icon: BsFillEmojiSurpriseFill,
    iconColor: 'oklch(79.5% 0.184 86.047)',
  },
  {
    name: 'sad',
    arabicName: 'أحزنني',
    Icon: BsFillEmojiTearFill,
    iconColor: 'oklch(79.5% 0.184 86.047)',
  },
  {
    name: 'angry',
    arabicName: 'أغضبني',
    Icon: BsFillEmojiAngryFill,
    iconColor: 'oklch(66.6% 0.179 58.318)',
  },
];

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

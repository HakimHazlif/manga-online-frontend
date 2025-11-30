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
  const [currentIcon, setCurrentIcon] = useState<ReactionType | undefined>(
    undefined,
  );
  const [userReact, setUserReaction] = useState<Reactions | null>(null);
  const [openReactions, setOpenReaction] = useState<boolean>(false);
  const [tooltip, setTooltip] = useState<Reactions | null>(null);

  useEffect(() => {
    setCurrentIcon(() => reactions.find((r) => r.name === userReact));
  }, [userReact]);

  return (
    <div className="mt-4 relative z-[100]">
      <button
        className="flex items-center gap-2 text-color-1 cursor-pointer p-2 rounded-full hover:bg-surface-hover transition-colors duration-200"
        onMouseEnter={() => {
          setOpenReaction(true);
        }}
        onMouseLeave={() => {
          setOpenReaction(false);
        }}
        onClick={() => {
          setUserReaction((prev) => (prev ? null : 'like'));
          setOpenReaction(false);
        }}
      >
        {currentIcon && userReact ? (
          <>
            <currentIcon.Icon
              size={24}
              style={{
                color: currentIcon.iconColor,
              }}
            />
            <span
              className="text-sm"
              style={{
                color: currentIcon.iconColor,
              }}
            >
              {currentIcon.arabicName}
            </span>
          </>
        ) : (
          <AiOutlineLike size={24} />
        )}
      </button>

      {openReactions && (
        <div
          className="absolute bottom-7.5 -right-2 -z-[100]"
          onMouseEnter={() => {
            setOpenReaction(true);
          }}
          onMouseLeave={() => {
            setOpenReaction(false);
          }}
        >
          <div className="bg-surface-2 rounded-full px-2 py-1 flex relative bottom-3">
            {reactions.map((react) => {
              const { Icon, name, arabicName, iconColor } = react;
              return (
                <div className="relative" key={name}>
                  <button
                    className="flex justify-center items-center gap-3 text-color-1 cursor-pointer p-2 rounded-full transition-all hover:scale-125 transform duration-200"
                    onMouseEnter={() => setTooltip(name)}
                    onMouseLeave={() => setTooltip(null)}
                    onClick={() => {
                      setUserReaction(name);
                      setTooltip(null);
                    }}
                  >
                    <span className="relative">
                      <Icon
                        className="text-2xl"
                        style={{
                          color: iconColor,
                        }}
                      />
                    </span>
                  </button>

                  {tooltip && tooltip === name && (
                    <div className="dark:bg-gray-950 bg-gray-600 text-white text-sm py-0.5 px-2 rounded-full absolute bottom-full left-1/2 -translate-x-1/2">
                      {arabicName}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentReaction;

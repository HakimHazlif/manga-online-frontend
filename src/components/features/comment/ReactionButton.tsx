import { reactions } from '@/constants/elements';
import { Reactions, ReactionType } from '@/types/comment';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { AiOutlineLike } from 'react-icons/ai';

const ReactionButton = ({
  userReact,
  setUserReaction,
  setOpenReaction,
}: {
  userReact: Reactions | null;
  setUserReaction: Dispatch<SetStateAction<Reactions | null>>;
  setOpenReaction: Dispatch<SetStateAction<boolean>>;
}) => {
  const [currentIcon, setCurrentIcon] = useState<ReactionType | undefined>(
    undefined,
  );

  useEffect(() => {
    setCurrentIcon(() => reactions.find((r) => r.name === userReact));
  }, [userReact]);

  return (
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
  );
};

export default ReactionButton;

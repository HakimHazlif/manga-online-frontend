import CommentableButton from '@/components/ui/buttons/CommentableButton';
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
    <CommentableButton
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
    </CommentableButton>
  );
};

export default ReactionButton;

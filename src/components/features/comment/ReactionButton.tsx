import CommentableButton from '@/components/ui/buttons/CommentableButton';
import { reactions } from '@/constants/elements';
import { Reactions, ReactionType } from '@/types/comment';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { AiOutlineLike } from 'react-icons/ai';

const ReactionButton = ({
  currentReaction,
  setOpenReaction,
  handleAddingOrDeletingReaction,
}: {
  currentReaction: Reactions | undefined;
  setOpenReaction: Dispatch<SetStateAction<boolean>>;
  handleAddingOrDeletingReaction: (react: Reactions) => void;
}) => {
  const [currentIcon, setCurrentIcon] = useState<ReactionType | undefined>(
    undefined,
  );

  useEffect(() => {
    const icon = reactions.find((r) => r.name === currentReaction);
    setCurrentIcon(icon);
  }, [currentReaction]);

  console.log({ currentIcon, currentReaction });

  return (
    <CommentableButton
      onMouseEnter={() => {
        setOpenReaction(true);
      }}
      onMouseLeave={() => {
        setOpenReaction(false);
      }}
      onClick={() => {
        handleAddingOrDeletingReaction('like');
        setOpenReaction(false);
      }}
    >
      {currentIcon && currentReaction ? (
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

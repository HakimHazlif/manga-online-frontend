'use client';

import { useState } from 'react';
import ReactionPopup from './ReactionPopup';
import ReactionButton from './ReactionButton';
import { ReactionResponse, Reactions } from '@/features/comment/types/comment';
import { useQueryClient } from '@tanstack/react-query';
import { useAddReaction } from '@/features/comment/_reaction/hooks/useAddReaction.hook';
import { CommentableTypes } from '@/features/comment/enums/enums';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { useDeleteReaction } from '@/features/comment/_reaction/hooks/useDeleteReaction.hook';
import { useUpdateReaction } from '@/features/comment/_reaction/hooks/useUpdateReaction.hook';

const CommentReaction = ({
  commentId,
  parentCommentId,
  userReact,
}: {
  commentId: string;
  parentCommentId?: string;
  userReact: ReactionResponse | undefined;
}) => {
  const [currentReact, setCurrentReact] = useState<Reactions | undefined>(
    userReact?.reactionType,
  );
  const [openReactions, setOpenReaction] = useState<boolean>(false);
  const queryClient = useQueryClient();
  const { currentItemData } = useCommentContext();
  const { addReaction } = useAddReaction();
  const { updateReaction } = useUpdateReaction();
  const { deleteReaction } = useDeleteReaction();

  function invalidateComments() {
    // why didn't I use ['comment', commentId] instead? that because during the initial render, sends six requests at once isn't the same of sends one request.
    // I know that more complacited than using clear ['comment', commentId].
    // I use ['comment', commentId] only during comment updating. in sense I use it when the update form has opened
    if (parentCommentId) {
      queryClient.invalidateQueries({
        queryKey: ['comments', CommentableTypes.replies, parentCommentId],
      });
    } else
      queryClient.invalidateQueries({
        queryKey: [
          'comments',
          currentItemData?.category,
          currentItemData?.itemId,
        ],
      });
  }

  function handleAddingReaction(reactionType: Reactions) {
    setCurrentReact(reactionType);
    addReaction(
      { commentId, reactionType },
      {
        onSuccess: invalidateComments,
      },
    );
  }

  function handleUpdatingReaction(reactionType: Reactions) {
    setCurrentReact(reactionType);
    updateReaction(
      { commentId, reactionType },
      {
        onSuccess: invalidateComments,
      },
    );
  }

  function handleDeletingReaction() {
    setCurrentReact(undefined);
    if (userReact)
      deleteReaction(
        { commentId },
        {
          onSuccess: invalidateComments,
        },
      );
  }

  function handleAddingOrDeletingReaction(reactionType: Reactions) {
    if (userReact) handleDeletingReaction();
    else handleAddingReaction(reactionType);
  }

  function handleUpdatingOrAddingReaction(reactionType: Reactions) {
    if (userReact) handleUpdatingReaction(reactionType);
    else handleAddingReaction(reactionType);
  }

  return (
    <div className="relative z-50">
      <ReactionButton
        currentReaction={currentReact}
        handleAddingOrDeletingReaction={handleAddingOrDeletingReaction}
        setOpenReaction={setOpenReaction}
      />

      {openReactions && (
        <ReactionPopup
          setOpenReaction={setOpenReaction}
          handleUpdatingOrAddingReaction={handleUpdatingOrAddingReaction}
        />
      )}
    </div>
  );
};

export default CommentReaction;

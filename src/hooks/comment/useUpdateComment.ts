import { useCommentContext } from '@/context/CommentsProvider.context';
import { updateComment as updateCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useUpdateComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateCommentApi,
    // onError: (err, ) => {},
    onSuccess: (_, variables) => {
      if (isReply && variables.commentId) {
        queryClient.invalidateQueries({
          queryKey: ['comments', CommentableTypes.replies, variables.commentId],
        });
      }

      if (currentParentCommentId)
        queryClient.invalidateQueries({
          queryKey: [
            'comments',
            CommentableTypes.replies,
            currentParentCommentId,
          ],
        });

      queryClient.invalidateQueries({
        queryKey: ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { updateComment: mutateAsync, isLodding: isPending };
};

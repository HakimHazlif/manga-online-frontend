import { useCommentContext } from '@/context/CommentsProvider.context';
import { deleteComment as deleteCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCommentApi,
    // onError: (err) => {},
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

  return { deleteComment: mutateAsync, isLoading: isPending };
};

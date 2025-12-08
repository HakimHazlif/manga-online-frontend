import { useCommentContext } from '@/context/CommentsProvider.context';
import { createComment as createCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useAddComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createCommentApi,
    // onError: (err,) => {},
    onSuccess: (_, variables) => {
      if (isReply && variables.commentId)
        queryClient.invalidateQueries({
          queryKey: ['comments', CommentableTypes.replies, variables.commentId],
        });

      queryClient.invalidateQueries({
        queryKey: ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { createComment: mutateAsync, isLoading: isPending };
};

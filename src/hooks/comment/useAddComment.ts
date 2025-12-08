import { createComment as createCommentApi } from '@/services/comment.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useAddComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createCommentApi,
    // onError: (err,) => {},
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey:
          isReply && variables.commentId
            ? ['comments', 'reply', variables.commentId]
            : ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { createComment: mutateAsync, isLoading: isPending };
};

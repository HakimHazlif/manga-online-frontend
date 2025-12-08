import { deleteComment as deleteCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCommentApi,
    // onError: (err) => {},
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: isReply
          ? ['comments', CommentableTypes.replies, variables.commentId]
          : ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { deleteComment: mutateAsync, isLoading: isPending };
};

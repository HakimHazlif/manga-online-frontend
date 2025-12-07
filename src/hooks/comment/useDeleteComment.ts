import { deleteComment as deleteCommentApi } from '@/services/comment.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteComment = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCommentApi,
    onMutate: async (newComment) => {
      const queryKeys = newComment.commentId
        ? ['replies', newComment.commentId]
        : ['comments', newComment.category, newComment.itemId];

      await queryClient.cancelQueries({
        queryKey: queryKeys,
      });

      const previousComments = queryClient.getQueryData(queryKeys);

      return { previousComments };
    },
    onError: (err, newComment, context) => {
      queryClient.setQueryData(
        newComment.commentId
          ? ['replies', newComment.commentId]
          : ['comments', newComment.category, newComment.itemId],
        context?.previousComments,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: variables.commentId
          ? ['replies', variables.commentId]
          : ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { deleteComment: mutateAsync, isLoading: isPending };
};

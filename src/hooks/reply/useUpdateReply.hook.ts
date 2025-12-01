import { updateReply as updateReplyApi } from '@/services/comment.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useUpdateReply = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateReplyApi,
    onMutate: async (newComment) => {
      await queryClient.cancelQueries({
        queryKey: ['replies', newComment.commentId],
      });

      const previousComments = queryClient.getQueryData([
        'replies',
        newComment.commentId,
      ]);

      return { previousComments };
    },
    onError: (err, newComment, context) => {
      queryClient.setQueryData(
        ['replies', newComment.commentId],
        context?.previousComments,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['replies', variables.commentId],
      });
    },
  });

  return { updateReply: mutateAsync, isLodding: isPending };
};

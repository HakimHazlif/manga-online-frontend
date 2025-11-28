import { updateComment as updateCommentApi } from '@/services/comment.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useUpdateComment = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateCommentApi,
    onMutate: async (newComment) => {
      await queryClient.cancelQueries({
        queryKey: ['comments', newComment.category, newComment.itemId],
      });

      const previousComments = queryClient.getQueryData([
        'comments',
        newComment.category,
        newComment.itemId,
      ]);

      return { previousComments };
    },
    onError: (err, newComment, context) => {
      queryClient.setQueryData(
        ['comments', newComment.category, newComment.itemId],
        context?.previousComments,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { updateComment: mutateAsync, isLodding: isPending };
};

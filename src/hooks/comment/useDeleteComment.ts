import { deleteComment as deleteCommentApi } from '@/services/comment.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteComment = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCommentApi,
    onMutate: async (newComment) => {
      await queryClient.cancelQueries({
        queryKey: ['chapterComments', newComment.category, newComment.itemId],
      });

      const previousComments = queryClient.getQueryData([
        'chapterComments',
        newComment.category,
        newComment.itemId,
      ]);

      return { previousComments };
    },
    onError: (err, newComment, context) => {
      queryClient.setQueryData(
        ['chapterComments', newComment.category, newComment.itemId],
        context?.previousComments,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['chapterComments', variables.category, variables.itemId],
      });
    },
  });

  return { deleteComment: mutateAsync, isLodding: isPending };
};

import { createComment as createCommentApi } from '@/services/comment.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useAddComment = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createCommentApi,
    onMutate: async (newComment) => {
      await queryClient.cancelQueries({
        queryKey: ['Comments', newComment.category, newComment.itemId],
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

  return { createComment: mutateAsync, isLodding: isPending };
};

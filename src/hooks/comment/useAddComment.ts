import { createComment as createCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCommentContext } from '@/context/CommentsProvider.context';

export const useAddComment = () => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createCommentApi,
    // onError: (err,) => {},
    onSuccess: (_, variables) => {
      // invalide the container data that update the repliesCount
      if (currentParentCommentId)
        // currentParentCommentId serves as the parent container that updates all replies data. why don't we use data.commentableId instead? that because the it the id of comment that itself one of the replies of parent comment.
        queryClient.invalidateQueries({
          queryKey: [
            'comments',
            CommentableTypes.replies,
            currentParentCommentId,
          ],
          refetchType: 'none',
        });
      else
        queryClient.invalidateQueries({
          queryKey: ['comments', variables.category, variables.itemId],
          refetchType: 'none',
        });
    },
  });

  return { createComment: mutateAsync, isLoading: isPending };
};

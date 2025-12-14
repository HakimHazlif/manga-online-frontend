import { useCommentContext } from '@/context/CommentsProvider.context';
import { deleteComment as deleteCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCommentApi,
    // onError: (err) => {},
    onSuccess: (_, variables) => {
      if (currentParentCommentId)
        // currentParentCommentId serves as the parent container that updates all replies data. why don't we use data.commentableId instead? that because the it the id of comment that itself one of the replies of parent comment.
        queryClient.invalidateQueries({
          queryKey: [
            'comments',
            CommentableTypes.replies,
            currentParentCommentId,
          ],
        });
      else
        queryClient.invalidateQueries({
          queryKey: ['comments', variables.category, variables.itemId],
        });
    },
  });

  return { deleteComment: mutateAsync, isLoading: isPending };
};

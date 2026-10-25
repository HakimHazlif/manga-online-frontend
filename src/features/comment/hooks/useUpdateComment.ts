import { useCommentContext } from '@/context/CommentsProvider.context';
import { updateComment as updateCommentApi } from '@/features/comment/services/comment.action';
import { CommentableTypes } from '@/features/comment/enums/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateCommentApi,
    // onError: (err, ) => {},
    onSuccess: (_, variables) => {
      // currentParentCommentId serves as the parent container that updates all replies data. why don't we use data.commentableId instead? that because the it the id of comment that itself one of the replies of parent comment.
      const queryKey = currentParentCommentId
        ? ['comments', CommentableTypes.replies, currentParentCommentId]
        : ['comments', variables.category, variables.itemId];

      queryClient.cancelQueries({
        queryKey,
      });
      queryClient.invalidateQueries({
        queryKey,
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { updateComment: mutateAsync, isLodding: isPending };
};

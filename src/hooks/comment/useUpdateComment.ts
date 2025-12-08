import { updateComment as updateCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useUpdateComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateCommentApi,
    // onError: (err, ) => {},
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: isReply
          ? ['comments', CommentableTypes.replies, variables.commentId]
          : ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { updateComment: mutateAsync, isLodding: isPending };
};

import { useCommentContext } from '@/context/CommentsProvider.context';
import { updateComment as updateCommentApi } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useUpdateComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateCommentApi,
    // onError: (err, ) => {},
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
        // we don't need currentParentCommentId here because first itemId doesn't refer to a reply, and second itemId asociates with mangaId, chapterId, or postId.
        queryClient.invalidateQueries({
          queryKey: ['comments', variables.category, variables.itemId],
        });
    },
  });

  return { updateComment: mutateAsync, isLodding: isPending };
};

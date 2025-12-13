import { useCommentContext } from '@/context/CommentsProvider.context';
import { fetchSingleItemData } from '@/lib/fetchData';
import { Comment, CommentImage } from '@/types/comment';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const URL_API = `${process.env.API_URL_BASE}`;

export const useDeleteImageFromComment = ({
  isReply = false,
}: { isReply?: boolean } = {}) => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { isPending, error, mutate } = useMutation({
    mutationFn: deleteImangesFromComment,
    onSuccess: (_, variables) => {
      if (isReply && variables.commentId) {
        queryClient.invalidateQueries({
          queryKey: ['comments', CommentableTypes.replies, variables.commentId],
        });
      }

      if (currentParentCommentId)
        queryClient.invalidateQueries({
          queryKey: [
            'comments',
            CommentableTypes.replies,
            currentParentCommentId,
          ],
        });

      queryClient.invalidateQueries({
        queryKey: [
          'comment',
          variables.category,
          variables.itemId,
          variables.commentId,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: ['comments', variables.category, variables.itemId],
      });
    },
  });

  return { error, isLoading: isPending, deleteCommentImage: mutate };
};

async function deleteImangesFromComment({
  images,
  category,
  itemId,
  commentId,
}: {
  images: CommentImage[];
  itemId: number;
  category: CommentableTypes;
  commentId: number;
}) {
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/images`,
    options: {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ images }),
      credentials: 'include',
    },
  });
}

import { useCommentContext } from '@/context/CommentsProvider.context';
import { fetchSingleItemData } from '@/lib/fetchData';
import { Comment } from '@/types/comment';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const URL_API = `${process.env.API_URL_BASE}`;

export const useAddImageToComment = () => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { isPending, error, mutate } = useMutation({
    mutationFn: addImangesToComment,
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

      queryClient.invalidateQueries({
        queryKey: [
          'comment',
          variables.category,
          variables.itemId,
          variables.commentId,
        ],
      });
    },
  });

  return { error, isLoading: isPending, addCommentImage: mutate };
};

async function addImangesToComment({
  images,
  category,
  itemId,
  commentId,
}: {
  images: File[];
  itemId: number;
  category: CommentableTypes;
  commentId: number;
}) {
  const formData = new FormData();

  images?.forEach((file) => {
    if (file instanceof File) {
      formData.append('images', file);
    }
  });

  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/images`,
    options: {
      method: 'POST',
      body: formData,
      credentials: 'include',
    },
  });
}

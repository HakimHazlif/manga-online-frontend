import { useCommentContext } from '@/context/CommentsProvider.context';
import { fetchSingleItemData } from '@/lib/fetchData';
import { Comment } from '@/types/comment';
import { CommentableTypes } from '@/types/enums';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

const URL_API = `${process.env.API_URL_BASE}`;

export const useAddImageToComment = () => {
  const queryClient = useQueryClient();
  const { currentParentCommentId } = useCommentContext();

  const { isPending, error, mutate } = useMutation({
    mutationFn: addImangesToComment,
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

      queryClient.invalidateQueries({
        queryKey: [
          'comment',
          variables.category,
          variables.itemId,
          variables.commentId,
        ],
      });
    },
    onError: (error) => {
      toast.error(error.message);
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

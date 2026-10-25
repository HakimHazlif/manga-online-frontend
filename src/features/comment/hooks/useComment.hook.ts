import { URL_API } from '@/constants/url';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { getRequest } from '@/lib/fetchData';
import { Comment } from '@/features/comment/types/comment';
import { CommentableTypes } from '@/features/comment/enums/enums';
import { useQuery } from '@tanstack/react-query';

export const useComment = (commentId: string) => {
  // const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: string = '',
    category: CommentableTypes = CommentableTypes.manga;

  if (currentItemData) {
    itemId = currentItemData.itemId;
    category = currentItemData.category;
  }

  const { error, isLoading, data } = useQuery({
    queryKey: ['comment', category, itemId, commentId],
    queryFn: () => {
      getRequest.includeCredentials();

      return getRequest.fetchSingleItemData<Comment>(
        `${URL_API}/${category}/${itemId}/comments/${commentId}`,
      );
    },
    enabled: !!currentItemData && !!itemId && !!category && !!commentId,
  });

  // useEffect(() => {
  //   if (!socket || !itemId) return;

  //   socket.emit(`join_${category}_room`, itemId);

  //   return () => {
  //     socket.emit(`leave_${category}_room`, itemId);
  //   };
  // }, [socket, itemId, category]);

  return {
    isLoading,
    error,
    comment: data as Comment,
  };
};

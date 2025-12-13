import { useCommentContext } from '@/context/CommentsProvider.context';
import { getComment } from '@/services/comment.action';
import { Comment } from '@/types/comment';
import { CommentableTypes } from '@/types/enums';
import { useQuery } from '@tanstack/react-query';

export const useComment = (commentId: number) => {
  // const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: number = 0,
    category: CommentableTypes = CommentableTypes.manga;

  if (currentItemData) {
    itemId = currentItemData.itemId;
    category = currentItemData.category;
  }

  const { error, isLoading, data } = useQuery({
    queryKey: ['comment', category, itemId, commentId],
    queryFn: () => getComment(itemId, category, commentId),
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

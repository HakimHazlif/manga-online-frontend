import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { getComments } from '@/services/comment.action';
import { CategoryType } from '@/types/general';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

// itemId is serve as mangaId, chapterId, or postId
export const useCommentReplies = (commentId: number) => {
  const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: number = 0,
    category: CategoryType = 'manga';

  if (currentItemData) {
    itemId = currentItemData.itemId;
    category = currentItemData.category;
  }

  const { error, isLoading, data } = useQuery({
    queryKey: ['replies', commentId], // because commentId is unique, unlike the comments keys
    queryFn: () => getComments(itemId, category, commentId),
    enabled: !!commentId && !!itemId,
  });

  useEffect(() => {
    if (!socket || !itemId || !commentId) return;

    socket.emit('join_reply_room', commentId);

    return () => {
      socket.emit('leave_reply_room', commentId);
    };
  }, [socket, itemId, commentId]);

  return {
    isLoading,
    error,
    replies: data?.data,
    repliesPagination: data?.pagination,
  };
};

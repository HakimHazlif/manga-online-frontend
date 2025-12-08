import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { getComments } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

export const useComments = () => {
  const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: number = 0,
    category: CommentableTypes = CommentableTypes.manga;

  if (currentItemData) {
    itemId = currentItemData.itemId;
    category = currentItemData.category;
  }

  const { error, isLoading, data } = useQuery({
    queryKey: ['comments', category, itemId],
    queryFn: () => getComments(itemId, category),
    enabled: !!currentItemData && !!itemId && !!category,
  });

  useEffect(() => {
    if (!socket || !itemId) return;

    socket.emit(`join_${category}_room`, itemId);

    return () => {
      socket.emit(`leave_${category}_room`, itemId);
    };
  }, [socket, itemId, category]);

  return {
    isLoading,
    error,
    comments: data?.data,
    commentsPagination: data?.pagination,
  };
};

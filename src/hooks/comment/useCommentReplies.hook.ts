import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { getReplies } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

// itemId is serve as mangaId, chapterId, or postId
export const useCommentReplies = (commentId: number) => {
  const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: number = 0,
    category: CommentableTypes = CommentableTypes.manga;

  if (currentItemData) {
    itemId = currentItemData.itemId;
    category = currentItemData.category;
  }

  const { error, isLoading, data } = useQuery({
    queryKey: ['comments', CommentableTypes.replies, commentId], // because commentId is unique, unlike the comments keys
    queryFn: () => getReplies(itemId, category, commentId),
    enabled: !!commentId && !!itemId,
  });

  useEffect(() => {
    if (!socket || !itemId || !commentId) return;

    socket.emit(`join_${CommentableTypes.replies}_room`, commentId);

    return () => {
      socket.emit(`leave_${CommentableTypes.replies}_room`, commentId);
    };
  }, [socket, itemId, commentId]);

  return {
    isLoading,
    error,
    replies: data?.data,
    repliesPagination: data?.pagination,
  };
};

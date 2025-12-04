import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { getComments } from '@/services/comment.action';
import { CategoryType } from '@/types/general';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

export const useComments = () => {
  const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: number = 0,
    category: CategoryType = 'manga';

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

    let eventName: string;

    switch (category) {
      case 'chapters':
        eventName = 'join_chapter_room';
        break;
      case 'posts':
        eventName = 'join_post_room';
        break;
      default:
        eventName = 'join_manga_room';
        break;
    }

    socket.emit(eventName, itemId);

    return () => {
      socket.emit(eventName, itemId);
    };
  }, [socket, itemId, category]);

  return {
    isLoading,
    error,
    chapterComments: data?.data,
    commentsPagination: data?.pagination,
  };
};

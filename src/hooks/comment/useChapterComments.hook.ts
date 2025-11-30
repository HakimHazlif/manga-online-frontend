import { useSocket } from '@/context/SocketProvider.context';
import { getComments } from '@/services/comment.action';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

export const useChpaterComments = (chapterId: number) => {
  const { socket } = useSocket();

  const { error, isLoading, data } = useQuery({
    queryKey: ['comments', 'chapters', chapterId],
    queryFn: () => getComments(chapterId, 'chapters'),
    enabled: !!chapterId,
  });

  useEffect(() => {
    if (!socket || !chapterId) return;

    socket.emit('join_chapter_room', chapterId);

    return () => {
      socket.emit('leave_chapter_room', chapterId);
    };
  }, [socket, chapterId]);

  return {
    isLoading,
    error,
    chapterComments: data?.data,
    commentsPagination: data?.pagination,
  };
};

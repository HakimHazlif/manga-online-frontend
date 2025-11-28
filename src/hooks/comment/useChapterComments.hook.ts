import { useSocket } from '@/context/SocketProvider.context';
import { getChapterComments } from '@/services/comment.action';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export const useChpaterComments = () => {
  const { socket } = useSocket();
  const chapterId = Number(useParams().chapterId) as number;

  const { error, isLoading, data } = useQuery({
    queryKey: ['Comments', 'chapters', chapterId],
    queryFn: () => getChapterComments(chapterId, 'chapters'),
    enabled: !!chapterId,
  });

  useEffect(() => {
    if (!socket || !chapterId) return;

    socket.emit('join_chapter', chapterId);

    return () => {
      socket.emit('leave_chapter', chapterId);
    };
  }, [socket, chapterId]);

  return { isLoading, error, chapterComments: data };
};

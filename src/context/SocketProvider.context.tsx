'use client';

import { getSocket } from '@/lib/socket';
import { Comment, Reply } from '@/types/comment';
import { useQueryClient } from '@tanstack/react-query';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Socket } from 'socket.io-client';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
});

const SocketProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    const socketInstance = getSocket();

    setSocket(socketInstance);

    socketInstance.on('connect', () => {
      setIsConnected(true);
    });

    socketInstance.on('disconnect', () => {
      setIsConnected(false);
    });

    socketInstance.on('new_comment', (comment: Comment) => {
      const { commentableId, commentableType } = comment;

      queryClient.setQueryData(
        ['comments', commentableType, commentableId],
        (oldData: Comment[]) => {
          if (!oldData) return [comment];

          return [comment, ...oldData];
        },
      );
    });

    socketInstance.on(
      'comment_deleted',
      (comment: {
        commentableId: number;
        commentableType: 'manga' | 'chapters' | 'posts';
      }) => {
        const { commentableId, commentableType } = comment;

        queryClient.setQueryData(
          ['comments', commentableType, commentableId],
          (oldData: Comment[]) => {
            if (!oldData) return [];
            return oldData.filter(
              (c: Comment) =>
                c.commentableId !== commentableId &&
                c.commentableType !== commentableType,
            );
          },
        );
      },
    );

    socketInstance.on('comment_updated', (comment: Comment) => {
      const { commentableId, commentableType } = comment;

      queryClient.setQueryData(
        ['comments', commentableType, commentableId],
        (oldData: Comment[]) => {
          if (!oldData) return [comment];

          return oldData.map((c: Comment) =>
            c.id === comment.id ? comment : c,
          );
        },
      );
    });

    socketInstance.on('new_reply', (reply: Reply) => {
      const { commentId } = reply;

      queryClient.setQueryData(['replies', commentId], (oldData: Reply[]) => {
        if (!oldData) return [reply];

        return [reply, ...oldData];
      });
    });

    socketInstance.on(
      'reply_deleted',
      (reply: { replyId: number; commentId: number }) => {
        const { replyId, commentId } = reply;

        queryClient.setQueryData(['replies', commentId], (oldData: Reply[]) => {
          if (!oldData) return [];
          return oldData.filter((c: Reply) => c.id !== replyId);
        });
      },
    );

    socketInstance.on('reply_updated', (reply: Reply) => {
      const { commentId } = reply;

      queryClient.setQueryData(['replies', commentId], (oldData: Reply[]) => {
        if (!oldData) return [reply];

        return oldData.map((c: Reply) => (c.id === reply.id ? reply : c));
      });
    });

    return () => {
      socketInstance.off('connect');
      socketInstance.off('disconnect');
      socketInstance.off('new_comment');
      socketInstance.off('comment_deleted');
      socketInstance.off('comment_updated');
      socketInstance.off('new_reply');
      socketInstance.off('reply_deleted');
      socketInstance.off('reply_updated');
    };
  }, [queryClient]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);

export default SocketProvider;

'use client';

import { getSocket } from '@/lib/socket';
import { Comment } from '@/types/comment';
import { CommentableTypes } from '@/types/enums';
import { MetadataType } from '@/types/Metadata';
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

    if (!socketInstance) return;

    socketInstance.on('connect', () => {
      setIsConnected(true);
    });

    socketInstance.on('disconnect', () => {
      setIsConnected(false);
    });

    socketInstance.on('new_comment', (comment: Comment) => {
      const { commentableId, commentableType } = comment;

      queryClient.invalidateQueries({
        queryKey: ['comments', commentableType, commentableId],
      });
    });

    socketInstance.on(
      'comment_delete',
      (comment: {
        commentableId: number;
        commentableType: CommentableTypes;
      }) => {
        const { commentableId, commentableType } = comment;

        queryClient.invalidateQueries({
          queryKey: ['comments', commentableType, commentableId],
        });
      },
    );

    socketInstance.on('comment_update', (comment: Comment) => {
      const { commentableId, commentableType } = comment;

      queryClient.invalidateQueries({
        queryKey: ['comments', commentableType, commentableId],
      });
    });

    return () => {
      socketInstance.off('connect');
      socketInstance.off('disconnect');
      socketInstance.off('new_comment');
      socketInstance.off('comment_delete');
      socketInstance.off('comment_update');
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

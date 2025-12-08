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
      console.log('new_comment', comment);

      queryClient.setQueryData<
        { data: Comment[]; pagination: MetadataType } | undefined
      >(['comments', commentableType, commentableId], (oldData) => {
        if (!oldData) {
          return {
            data: [comment],
            pagination: {
              page: 1,
              resultsNumber: 1,
              pages: 1,
              total: 1,
            },
          };
        }

        return {
          data: [comment, ...oldData.data],
          pagination: {
            ...oldData.pagination,
            resultsNumber: oldData.pagination.resultsNumber + 1,
            total: oldData.pagination.total + 1,
          },
        };
      });
    });

    socketInstance.on(
      'comment_delete',
      (comment: {
        commentableId: number;
        commentableType: CommentableTypes;
      }) => {
        const { commentableId, commentableType } = comment;

        queryClient.setQueryData<
          { data: Comment[]; pagination: MetadataType } | undefined
        >(['comments', commentableType, commentableId], (oldData) => {
          if (!oldData)
            return {
              data: [],
              pagination: {
                page: 1,
                resultsNumber: 0,
                pages: 1,
                total: 0,
              },
            };

          return {
            data: oldData.data.filter(
              (c: Comment) =>
                c.commentableId !== commentableId &&
                c.commentableType !== commentableType,
            ),
            pagination: {
              ...oldData.pagination,
              resultsNumber: oldData.pagination.resultsNumber - 1,
              total: oldData.pagination.total - 1,
            },
          };
        });
      },
    );

    socketInstance.on('comment_update', (comment: Comment) => {
      const { commentableId, commentableType } = comment;

      queryClient.setQueryData<
        { data: Comment[]; pagination: MetadataType } | undefined
      >(['comments', commentableType, commentableId], (oldData) => {
        if (!oldData)
          return {
            data: [comment],
            pagination: {
              page: 1,
              resultsNumber: 1,
              pages: 1,
              total: 1,
            },
          };

        return {
          data: oldData.data.map((c: Comment) =>
            c.id === comment.id ? comment : c,
          ),
          pagination: oldData.pagination,
        };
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

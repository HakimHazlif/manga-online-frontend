import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { getComments } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export const useComments = () => {
  const [remainingComments, setRemainingComments] = useState<number>(-1);
  const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: number = 0,
    category: CommentableTypes = CommentableTypes.manga;

  if (currentItemData) {
    itemId = currentItemData.itemId;
    category = currentItemData.category;
  }

  const {
    error,
    isLoading,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['comments', category, itemId],
    queryFn: ({ pageParam }) => getComments(itemId, category, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { pagination } = lastPage;

      if (pagination.pages > pagination.page) {
        return pagination.page + 1;
      }
      return undefined;
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    enabled: !!currentItemData && !!itemId && !!category,
  });

  useEffect(() => {
    if (!socket || !itemId) return;

    socket.emit(`join_${category}_room`, itemId);

    return () => {
      socket.emit(`leave_${category}_room`, itemId);
    };
  }, [socket, itemId, category]);

  useEffect(() => {
    const lastPage = data?.pages?.at(-1);
    console.log(lastPage);

    if (lastPage?.pagination?.resultsNumber) {
      setRemainingComments((prev) => {
        if (prev === -1) {
          return lastPage.pagination.total - lastPage.pagination.resultsNumber;
        }

        return Math.max(prev - lastPage.pagination.resultsNumber, 0);
      });
    }
  }, [data?.pages]);

  return {
    isLoading,
    error,
    comments: data?.pages?.flatMap((page) => page.data) ?? [],
    remainingComments,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};

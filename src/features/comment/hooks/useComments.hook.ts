import { URL_API } from '@/constants/url';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { getRequest } from '@/lib/fetchData';
import { Comment } from '@/features/comment/types/comment';
import { CommentableTypes } from '@/features/comment/enums/enums';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export const useComments = () => {
  const [remainingCount, setRemainingCount] = useState<number>(-1);
  const { socket } = useSocket();
  const { currentItemData } = useCommentContext();

  let itemId: string = '',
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
    queryFn: ({ pageParam }) => {
      getRequest.includeCredentials();

      return getRequest.fetchMultipleItemsData<Comment[]>(
        `${URL_API}/${category}/${itemId}/comments?page=${pageParam}&limit=5`,
      );
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { pagination } = lastPage;

      if (pagination.pages > pagination.page) {
        return pagination.page + 1;
      }
      return undefined;
    },
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    enabled: !!currentItemData && !!itemId && !!category,
  });

  const comments = data?.pages?.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    if (!socket || !itemId) return;

    socket.emit(`join_${category}_room`, itemId);

    return () => {
      socket.emit(`leave_${category}_room`, itemId);
    };
  }, [socket, itemId, category]);

  useEffect(() => {
    const lastPage = data?.pages?.at(-1);

    if (lastPage?.pagination?.resultsNumber) {
      setRemainingCount(lastPage.pagination.total - comments.length);
    }
  }, [comments.length, data?.pages]);

  return {
    isLoading,
    error,
    comments,
    commentsCount: data?.pages[0]?.pagination?.total ?? 0,
    remainingCount,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};

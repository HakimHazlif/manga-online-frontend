import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { getReplies } from '@/services/comment.action';
import { CommentableTypes } from '@/types/enums';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

// itemId is serve as mangaId, chapterId, or postId
export const useCommentReplies = (commentId: number) => {
  const [remainingReplies, setRemainingReplies] = useState<number>(-1);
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
    queryKey: ['comments', CommentableTypes.replies, commentId],
    queryFn: ({ pageParam }) =>
      getReplies(itemId, category, commentId, pageParam),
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
    enabled: !!commentId && !!itemId,
  });

  useEffect(() => {
    if (!socket || !itemId || !commentId) return;

    socket.emit(`join_${CommentableTypes.replies}_room`, commentId);

    return () => {
      socket.emit(`leave_${CommentableTypes.replies}_room`, commentId);
    };
  }, [socket, itemId, commentId]);

  useEffect(() => {
    const lastPage = data?.pages?.at(-1);
    console.log(lastPage);

    if (lastPage?.pagination?.resultsNumber) {
      setRemainingReplies((prev) => {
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
    replies: data?.pages?.flatMap((page) => page.data) ?? [],
    repliesCount: data?.pages[0]?.pagination?.total ?? 0,
    remainingReplies,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};

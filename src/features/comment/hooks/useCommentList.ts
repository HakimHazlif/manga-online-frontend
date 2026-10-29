import { useCommentContext } from '@/context/CommentsProvider.context';
import { useSocket } from '@/context/SocketProvider.context';
import { useEffect, useState } from 'react';
import { useComments } from './useComment';

export function useCommentList({
  isReplies = false,
}: { isReplies?: boolean } = {}) {
  const [remainingCount, setRemainingCount] = useState<number>(-1);
  const { referenceId, commentId, commentRoute } = useCommentContext();
  const { socket } = useSocket();

  const { useList, useReplies } = useComments();

  const {
    error,
    isLoading,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = isReplies ? useReplies() : useList();

  const comments = data?.pages?.flatMap((page) => page.data) ?? [];

  const stripTrailingS = (word: string) =>
    word.endsWith('s') ? word.slice(0, -1) : word;

  useEffect(() => {
    if (!socket) return;

    isReplies &&
      commentId &&
      socket.emit(`join_comment_replies_room`, commentId);

    !isReplies &&
      referenceId &&
      socket.emit(
        `join_${stripTrailingS(commentRoute)}_comments_room`,
        referenceId,
      );

    // TODO: in server add these rooms:
    // join_manga_comments_room, join_chapter_comments_room, join_post_comments_room, join_comment_replies_room

    return () => {
      isReplies &&
        commentId &&
        socket?.emit(`leave_comment_replies_room`, commentId);
      !isReplies &&
        referenceId &&
        socket?.emit(
          `leave_${stripTrailingS(commentRoute)}_comments_room`,
          referenceId,
        );
    };
  }, [socket, referenceId, commentId]);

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
}

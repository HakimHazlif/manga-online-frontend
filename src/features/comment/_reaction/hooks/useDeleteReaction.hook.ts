import { deleteRequest } from '@/lib/fetchData';
import { ReactionResponse } from '@/features/comment/types/comment';
import { useMutation } from '@tanstack/react-query';

const URL_API = `${process.env.SERVER_API_BASE}`;

export const useDeleteReaction = () => {
  const { isPending, error, mutate } = useMutation({
    mutationFn: deleteReactionToComment,
  });

  return { error, isLoading: isPending, deleteReaction: mutate };
};

async function deleteReactionToComment({
  commentId,
}: {
  commentId: string;
}): Promise<ReactionResponse> {
  return await deleteRequest
    .includeCredentials()
    .fetchSingleItemData<ReactionResponse>(`${URL_API}/reactions/${commentId}`);
}

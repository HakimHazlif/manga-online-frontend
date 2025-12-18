import { fetchSingleItemData } from '@/lib/fetchData';
import { ReactionResponse } from '@/types/comment';
import { useMutation } from '@tanstack/react-query';

const URL_API = `${process.env.API_URL_BASE}`;

export const useDeleteReaction = () => {
  const { isPending, error, mutate } = useMutation({
    mutationFn: deleteReactionToComment,
  });

  return { error, isLoading: isPending, deleteReaction: mutate };
};

async function deleteReactionToComment({
  commentId,
}: {
  commentId: number;
}): Promise<ReactionResponse> {
  return await fetchSingleItemData<ReactionResponse>({
    url: `${URL_API}/reactions/${commentId}`,
    options: {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    },
  });
}

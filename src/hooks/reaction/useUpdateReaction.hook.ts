import { fetchSingleItemData } from '@/lib/fetchData';
import { ReactionResponse, Reactions } from '@/types/comment';
import { useMutation } from '@tanstack/react-query';

const URL_API = `${process.env.API_URL_BASE}`;

export const useUpdateReaction = () => {
  const { isPending, error, mutate } = useMutation({
    mutationFn: updateReactionToComment,
  });

  return { error, isLoading: isPending, updateReaction: mutate };
};

async function updateReactionToComment({
  commentId,
  reactionType,
}: {
  commentId: number;
  reactionType: Reactions;
}): Promise<ReactionResponse> {
  return await fetchSingleItemData<ReactionResponse>({
    url: `${URL_API}/reactions/${commentId}`,
    options: {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ reactionType }),
      credentials: 'include',
    },
  });
}

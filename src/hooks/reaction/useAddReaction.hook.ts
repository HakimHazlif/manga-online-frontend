import { fetchSingleItemData } from '@/lib/fetchData';
import { ReactionResponse, Reactions } from '@/types/comment';
import { useMutation } from '@tanstack/react-query';

const URL_API = `${process.env.API_URL_BASE}`;

export const useAddReaction = () => {
  const { isPending, error, mutate } = useMutation({
    mutationFn: addReactionToComment,
  });

  return { error, isLoading: isPending, addReaction: mutate };
};

async function addReactionToComment({
  commentId,
  reactionType,
}: {
  commentId: number;
  reactionType: Reactions;
}): Promise<ReactionResponse> {
  return await fetchSingleItemData<ReactionResponse>({
    url: `${URL_API}/reactions/${commentId}`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ reactionType }),
      credentials: 'include',
    },
  });
}

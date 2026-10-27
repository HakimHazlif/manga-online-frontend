import { postRequest } from '@/lib/fetchData';
import { ReactionResponse, Reactions } from '@/features/comment/types/comment';
import { useMutation } from '@tanstack/react-query';

const URL_API = `${process.env.SERVER_API_BASE}`;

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
  commentId: string;
  reactionType: Reactions;
}): Promise<ReactionResponse> {
  return await postRequest
    .includeCredentials()
    .setBody(JSON.stringify({ reactionType }))
    .fetchSingleItemData<ReactionResponse>(`${URL_API}/reactions/${commentId}`);
}

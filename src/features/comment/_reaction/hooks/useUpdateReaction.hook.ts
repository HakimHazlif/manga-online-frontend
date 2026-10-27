import { patchRequest } from '@/lib/fetchData';
import { ReactionResponse, Reactions } from '@/features/comment/types/comment';
import { useMutation } from '@tanstack/react-query';

const URL_API = `${process.env.SERVER_API_BASE}`;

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
  commentId: string;
  reactionType: Reactions;
}): Promise<ReactionResponse> {
  return await patchRequest
    .includeCredentials()
    .setBody(JSON.stringify({ reactionType }))
    .fetchSingleItemData<ReactionResponse>(`${URL_API}/reactions/${commentId}`);
}

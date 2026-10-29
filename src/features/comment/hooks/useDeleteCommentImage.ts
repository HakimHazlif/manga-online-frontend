import { useComments } from './useComment';

export const useDeleteCommentImage = () => {
  const { useDeleteImages } = useComments();
  const { error, isPending, mutate } = useDeleteImages();

  return { error, isLoading: isPending, deleteCommentImage: mutate };
};

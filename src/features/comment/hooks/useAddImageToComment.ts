import { useComments } from './useComment';

export const useAddImageToComment = () => {
  const { useAddImages } = useComments();
  const { error, mutate, isPending } = useAddImages();

  return { error, isLoading: isPending, addCommentImage: mutate };
};

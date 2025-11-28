import { fetchMultipleItemsData, fetchSingleItemData } from '@/lib/fetchData';
import { Comment, CommentRequest } from '@/types/comment';
import { CategoryType } from '@/types/general';

const URL_API = `${process.env.API_URL_BASE}`;

export const getChapterComments = async (
  itemId: number,
  category: CategoryType,
) => {
  return await fetchMultipleItemsData<Comment[]>({
    url: `${URL_API}/${category}/${itemId}/comments`,
  });
};

export const createComment = async ({
  comment,
  itemId,
  category,
}: {
  comment: CommentRequest;
  itemId: number;
  category: CategoryType;
}) => {
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(comment),
      credentials: 'include',
    },
  });
};

export const updateComment = async ({
  updatedComment,
  commentId,
  itemId,
  category,
}: {
  updatedComment: CommentRequest;
  commentId: number;
  itemId: number;
  category: CategoryType;
}) => {
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}`,
    options: {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedComment),
      credentials: 'include',
    },
  });
};

export const deleteComment = async ({
  commentId,
  itemId,
  category,
}: {
  commentId: number;
  itemId: number;
  category: CategoryType;
}) => {
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}`,
    options: {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    },
  });
};

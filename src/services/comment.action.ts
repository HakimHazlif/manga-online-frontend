import { fetchMultipleItemsData, fetchSingleItemData } from '@/lib/fetchData';
import { Comment, CommentRequest, Reply } from '@/types/comment';
import { CategoryType } from '@/types/general';

const URL_API = `${process.env.API_URL_BASE}`;

export const getComments = async (itemId: number, category: CategoryType) => {
  return await fetchMultipleItemsData<Comment[]>({
    url: `${URL_API}/${category}/${itemId}/comments`,
  });
};

export const getReplies = async (
  commentId: number,
  itemId: number,
  category: CategoryType,
) => {
  return await fetchMultipleItemsData<Reply[]>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/replies`,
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
  const formData = new FormData();
  formData.append('content', comment.content);

  if (comment.images)
    comment.images?.forEach((file) => {
      if (file instanceof File) {
        formData.append('images', file);
      }
    });

  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments`,
    options: {
      method: 'POST',
      body: formData,
      credentials: 'include',
    },
  });
};

export const createReply = async ({
  comment,
  commentId,
  itemId,
  category,
}: {
  comment: CommentRequest;
  commentId: number;
  itemId: number;
  category: CategoryType;
}) => {
  const formData = new FormData();
  formData.append('content', comment.content);

  if (comment.images)
    comment.images?.forEach((file) => {
      if (file instanceof File) {
        formData.append('images', file);
      }
    });

  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/replies`,
    options: {
      method: 'POST',
      body: formData,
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

export const updateReply = async ({
  updatedComment,
  commentId,
  replyId,
  itemId,
  category,
}: {
  updatedComment: CommentRequest;
  commentId: number;
  replyId: number;
  itemId: number;
  category: CategoryType;
}) => {
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/replies/${replyId}`,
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

export const deleteReply = async ({
  commentId,
  replyId,
  itemId,
  category,
}: {
  commentId: number;
  replyId: number;
  itemId: number;
  category: CategoryType;
}) => {
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/replies/${replyId}`,
    options: {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    },
  });
};

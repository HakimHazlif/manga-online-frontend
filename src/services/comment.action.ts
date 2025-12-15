import { fetchMultipleItemsData, fetchSingleItemData } from '@/lib/fetchData';
import {
  Comment,
  CommentImage,
  CommentRequest,
  UpdateCommentRequest,
} from '@/types/comment';
import { CommentableTypes } from '@/types/enums';

const URL_API = `${process.env.API_URL_BASE}`;

export const getComments = async (
  itemId: number,
  category: CommentableTypes,
  page: number,
) => {
  return await fetchMultipleItemsData<Comment[]>({
    url: `${URL_API}/${category}/${itemId}/comments?page=${page}&limit=5`,
    options: { credentials: 'include' },
  });
};

export const getComment = async (
  itemId: number,
  category: CommentableTypes,
  commentId: number,
) => {
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}`,
    options: { credentials: 'include' },
  });
};

export const getReplies = async (
  itemId: number,
  category: CommentableTypes,
  commentId: number,
  page: number,
) => {
  return await fetchMultipleItemsData<Comment[]>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/replies?page=${page}&limit=5`,
    options: { credentials: 'include' },
  });
};

export const createComment = async ({
  comment,
  itemId,
  category,
  commentId = undefined,
}: {
  comment: CommentRequest;
  itemId: number;
  category: CommentableTypes;
  commentId?: number;
}) => {
  const formData = new FormData();
  formData.append('content', comment.content);

  if (comment?.images)
    comment.images?.forEach((file) => {
      if (file instanceof File) {
        formData.append('images', file);
      }
    });

  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments${commentId ? `/${commentId}` : ''}`,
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
  updatedComment: UpdateCommentRequest;
  commentId: number;
  itemId: number;
  category: CommentableTypes;
}) => {
  if (!updatedComment.content && !updatedComment.status) return;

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
  category: CommentableTypes;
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

export const insertImagesToComment = async ({
  updatedComment,
  commentId,
  itemId,
  category,
}: {
  updatedComment: CommentRequest;
  commentId: number;
  itemId: number;
  category: CommentableTypes;
}) => {
  if (!updatedComment?.images) throw new Error('لم تقم بإضافة أي صورة');

  const formData = new FormData();
  updatedComment.images?.forEach((file) => {
    if (file instanceof File) {
      formData.append('images', file);
    }
  });

  // this request returns updated comment, doesn't only images
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/images`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: formData,
      credentials: 'include',
    },
  });
};

export const deleteImagesFromComment = async ({
  updatedComment,
  commentId,
  itemId,
  category,
}: {
  updatedComment: CommentImage[];
  commentId: number;
  itemId: number;
  category: CommentableTypes;
}) => {
  // this request returns updated comment, doesn't only images
  return await fetchSingleItemData<Comment>({
    url: `${URL_API}/${category}/${itemId}/comments/${commentId}/images`,
    options: {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedComment),
      credentials: 'include',
    },
  });
};

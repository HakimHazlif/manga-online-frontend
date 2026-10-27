import { deleteRequest, patchRequest, postRequest } from '@/lib/fetchData';
import {
  Comment,
  CommentImage,
  CommentRequest,
  UpdateCommentRequest,
} from '@/features/comment/types/comment';
import { CommentableTypes } from '@/features/comment/enums/enums';
import { setCommentFormData } from '../utils/setCommentFormData';

const URL_API = `${process.env.SERVER_API_BASE}`;

export const createComment = async ({
  comment,
  itemId,
  category,
  commentId = undefined,
}: {
  comment: CommentRequest;
  itemId: string;
  category: CommentableTypes;
  commentId?: string;
}) => {
  return await postRequest
    .includeCredentials()
    .setBody(setCommentFormData(comment.content, comment.images))
    .fetchSingleItemData<Comment>(
      `${URL_API}/${category}/${itemId}/comments${commentId ? `/${commentId}` : ''}`,
    );
};

export const updateComment = async ({
  updatedComment,
  commentId,
  itemId,
  category,
}: {
  updatedComment: UpdateCommentRequest;
  commentId: string;
  itemId: string;
  category: CommentableTypes;
}) => {
  if (!updatedComment.content && !updatedComment.status) return;

  return await patchRequest
    .includeCredentials()
    .setBody(JSON.stringify(updatedComment))
    .fetchSingleItemData<Comment>(
      `${URL_API}/${category}/${itemId}/comments/${commentId}`,
    );
};

export const deleteComment = async ({
  commentId,
  itemId,
  category,
}: {
  commentId: string;
  itemId: string;
  category: CommentableTypes;
}) => {
  return await deleteRequest
    .includeCredentials()
    .fetchSingleItemData<Comment>(
      `${URL_API}/${category}/${itemId}/comments/${commentId}`,
    );
};

export const insertImagesToComment = async ({
  updatedComment,
  commentId,
  itemId,
  category,
}: {
  updatedComment: CommentRequest;
  commentId: string;
  itemId: string;
  category: CommentableTypes;
}) => {
  if (!updatedComment?.images) throw new Error('لم تقم بإضافة أي صورة');

  return await postRequest
    .includeCredentials()
    .setBody(setCommentFormData(undefined, updatedComment.images))
    .fetchSingleItemData<Comment>(
      `${URL_API}/${category}/${itemId}/comments/${commentId}/images`,
    );
};

export const deleteImagesFromComment = async ({
  updatedComment,
  commentId,
  itemId,
  category,
}: {
  updatedComment: CommentImage[];
  commentId: string;
  itemId: string;
  category: CommentableTypes;
}) => {
  // this request returns updated comment, doesn't only images

  return await deleteRequest
    .includeCredentials()
    .setBody(JSON.stringify(updatedComment))
    .fetchSingleItemData<Comment>(
      `${URL_API}/${category}/${itemId}/comments/${commentId}/images`,
    );
};

'use client';

import {
  CommentFormData,
  commentSchema,
} from '@/features/comment/schemas/commentSchema';
import { Formik } from 'formik';
import { useAddComment } from '@/features/comment/hooks/useAddComment';
import { useCommentContext } from '@/context/CommentsProvider.context';
import CommentForm from './CommentForm';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { ClientImage } from '@/features/user/types/clientImage';

const CommentFormik = ({
  rows = 4,
  addCancelButton = false,
  commentId = undefined,
  isReply = false,
}: {
  rows?: number;
  addCancelButton?: boolean;
  commentId?: string;
  isReply?: boolean;
}) => {
  const { setOpenCommentField, currentItemData } = useCommentContext();
  const { createComment } = useAddComment();
  const [images, setImages] = useState<ClientImage[]>([]);

  return (
    <Formik
      initialValues={{
        content: '',
        images: [],
      }}
      validationSchema={commentSchema}
      onSubmit={(
        newUserComment: CommentFormData,
        { setSubmitting, resetForm },
      ) => {
        if (isReply && !commentId) {
          toast.error('حدث خطأ ما. رجاء أعد المحاولة');
          setSubmitting(false);
          return;
        }

        if (!currentItemData?.itemId && !currentItemData?.category) {
          toast.error('حدث خطأ ما. رجاء أعد المحاولة');
          setSubmitting(false);
          return;
        }

        createComment(
          {
            comment: newUserComment,
            commentId: commentId && isReply ? commentId : undefined,
            itemId: currentItemData?.itemId,
            category: currentItemData?.category,
          },
          {
            onSuccess: () => {
              resetForm();
              setImages([]);
              setOpenCommentField(null);
              toast.success('تم إضافة التعليق بنجاح');
            },
            onError: (error) => {
              toast.error(error.message);
            },
          },
        );

        setSubmitting(false);
      }}
    >
      <CommentForm
        rows={rows}
        addCancelButton={addCancelButton}
        images={images}
        setImages={setImages}
      />
    </Formik>
  );
};

export default CommentFormik;

'use client';

import { CommentFormData, commentSchema } from '@/schemas/commentSchema';
import { Formik } from 'formik';
import { useAddComment } from '@/hooks/comment/useAddComment';
import { useCommentContext } from '@/context/CommentsProvider.context';
import CommentForm from './CommentForm';
import toast from 'react-hot-toast';

const CommentFormik = ({
  rows = 4,
  addCancelButton = false,
  commentId = undefined,
  isReply = false,
}: {
  rows?: number;
  addCancelButton?: boolean;
  commentId?: number;
  isReply?: boolean;
}) => {
  const { setOpenCommentField, currentItemData } = useCommentContext();
  const { createComment } = useAddComment({ isReply });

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
              setOpenCommentField(null);
            },
          },
        );

        setSubmitting(false);
      }}
    >
      <CommentForm rows={rows} addCancelButton={addCancelButton} />
    </Formik>
  );
};

export default CommentFormik;

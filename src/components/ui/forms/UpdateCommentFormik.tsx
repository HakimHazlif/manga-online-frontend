import { useCommentContext } from '@/context/CommentsProvider.context';
import { useUpdateComment } from '@/hooks/comment/useUpdateComment';
import { CommentFormData, commentSchema } from '@/schemas/commentSchema';
import { Formik } from 'formik';
import toast from 'react-hot-toast';
import UpdateCommentForm from './UpdateCommentForm';
import { useComment } from '@/hooks/comment/useComment.hook';

const UpdateCommentFormik = ({
  commentId,
  rows = 4,
  isReply = false,
}: {
  rows?: number;
  addCancelButton?: boolean;
  commentId: number;
  isReply?: boolean;
}) => {
  const { comment, isLoading } = useComment(commentId);
  const { setOpenCommentUpdate, currentItemData } = useCommentContext();
  const { updateComment } = useUpdateComment({ isReply });

  return (
    <Formik
      enableReinitialize={true}
      initialValues={{
        content: comment?.content || '',
      }}
      validationSchema={commentSchema}
      onSubmit={(
        updatedComment: CommentFormData,
        { setSubmitting, resetForm },
      ) => {
        if (!currentItemData?.itemId && !currentItemData?.category) {
          toast.error('حدث خطأ ما. رجاء أعد المحاولة');
          setSubmitting(false);
          return;
        }

        // it may a user changed only images
        if (updatedComment.content.trim() === comment?.content.trim()) {
          resetForm();
          setOpenCommentUpdate(null);
          setSubmitting(false);
          return;
        }

        updateComment(
          {
            updatedComment: { content: updatedComment.content },
            commentId: commentId,
            itemId: currentItemData?.itemId,
            category: currentItemData?.category,
          },
          {
            onSuccess: () => {
              resetForm();
              setOpenCommentUpdate(null);
            },
          },
        );

        setSubmitting(false);
      }}
    >
      <UpdateCommentForm
        isReply={isReply}
        comment={comment}
        isCommentLoading={isLoading}
        rows={rows}
      />
    </Formik>
  );
};

export default UpdateCommentFormik;

'use client';

import { CommentFormData, commentSchema } from '@/schemas/commentSchema';
import { MAX_BIO_LENGTH } from '@/constants/lengths';
import { Form, Formik } from 'formik';
import CommentInput from '../inputs/CommentInput';

const CommentForm = ({
  rows = 4,
  addCancelButton = false,
}: {
  rows?: number;
  addCancelButton?: boolean;
}) => {
  return (
    <Formik
      initialValues={{
        comment: '',
      }}
      validationSchema={commentSchema}
      onSubmit={(newUserComment: CommentFormData, { setSubmitting }) => {
        // dispatch(updateUserData(user));

        setSubmitting(false);
      }}
    >
      <Form className="text-sm flex flex-col gap-3">
        <CommentInput
          id="comment"
          label="تعليق المستخدم"
          placeholder="شارك أفكارك حول هذا الفصل..."
          addCancelButton={addCancelButton}
          rows={rows}
          maxLength={MAX_BIO_LENGTH}
        />
      </Form>
    </Formik>
  );
};

export default CommentForm;

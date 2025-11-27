import * as yup from 'yup';
import { MAX_BIO_LENGTH } from '@/constants/lengths';

export const commentSchema = yup.object({
  comment: yup
    .string()
    .max(
      MAX_BIO_LENGTH,
      `لا يجب أن يزيد التعليق عن ${MAX_BIO_LENGTH} ${MAX_BIO_LENGTH > 10 ? 'حرفا' : 'أحرف'}`,
    ),
});

export type CommentFormData = yup.InferType<typeof commentSchema>;

import { MAX_BIO_LENGTH } from '@/constants/lengths';
import * as yup from 'yup';

export const bioSchema = yup.object({
  bio: yup
    .string()
    .max(
      MAX_BIO_LENGTH,
      `النبذة يجب أن لا تزيد عن ${MAX_BIO_LENGTH} ${MAX_BIO_LENGTH > 10 ? 'حرفا' : 'أحرف'}`,
    ),
});

export type bioFormData = yup.InferType<typeof bioSchema>;

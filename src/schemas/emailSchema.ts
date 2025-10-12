import * as yup from 'yup';

export const emailSchema = yup.object({
  email: yup
    .string()
    .required('البريد الالكتروني مطلوب')
    .email('بريدك الالكتروني غير صالح')
    .trim(),
});

export type EmailFormData = yup.InferType<typeof emailSchema>;

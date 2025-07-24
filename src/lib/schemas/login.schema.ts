import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup
    .string()
    .email('بريدك الإلكتروني غير صالح')
    .required('البريد الإلكتروني مطلوب'),
  password: yup
    .string()
    .min(6, 'كلمة المرور يجب أن تقل على 6 أحرف')
    .required('كلمة المرور مطلوبة'),
});

export type LoginFormData = yup.InferType<typeof loginSchema>;

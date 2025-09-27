import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup.string().required('البريد الإلكتروني أو اسم المستخدم مطلوب'),
  password: yup
    .string()
    .min(6, 'كلمة المرور يجب أن لا تقل على 6 أحرف')
    .required('كلمة المرور مطلوبة'),
});

export type LoginFormData = yup.InferType<typeof loginSchema>;

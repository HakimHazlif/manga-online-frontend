import { MIN_PASSWORD_LENGHT } from '@/constants/lengths';
import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup.string().required('البريد الإلكتروني أو اسم المستخدم مطلوب'),
  password: yup
    .string()
    .min(
      MIN_PASSWORD_LENGHT,
      `كلمة المرور يجب أن لا تقل على ${MIN_PASSWORD_LENGHT} أحرف`,
    )
    .required('كلمة المرور مطلوبة'),
});

export type LoginFormData = yup.InferType<typeof loginSchema>;

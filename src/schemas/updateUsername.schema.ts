import {
  MAX_USERNAME_LENGTH,
  MIN_PASSWORD_LENGHT,
  MIN_USERNAME_LENGTH,
} from '@/constants/lengths';
import * as yup from 'yup';

export const updateUsernameSchema = yup.object({
  username: yup
    .string()
    .required('اسم المستخدم مطلوب')
    .min(
      MIN_USERNAME_LENGTH,
      `كلمة المرور يجب أن لا تقل على ${MIN_USERNAME_LENGTH} أحرف`,
    )
    .max(
      MAX_USERNAME_LENGTH,
      `كلمة المرور يجب أن لا تزيد عن ${MAX_USERNAME_LENGTH} أحرف`,
    ),
  password: yup
    .string()
    .min(
      MIN_PASSWORD_LENGHT,
      `كلمة المرور يجب أن لا تقل على ${MIN_PASSWORD_LENGHT} أحرف`,
    )
    .required('كلمة المرور مطلوبة'),
});

export type updateUsernameFormData = yup.InferType<typeof updateUsernameSchema>;

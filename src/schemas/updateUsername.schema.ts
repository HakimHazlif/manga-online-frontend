import {
  MAX_USERNAME_LENGTH,
  MIN_PASSWORD_LENGTH,
  MIN_USERNAME_LENGTH,
} from '@/constants/lengths';
import * as yup from 'yup';

export const updateUsernameSchema = yup.object({
  username: yup
    .string()
    .required('اسم المستخدم مطلوب')
    .min(
      MIN_USERNAME_LENGTH,
      `كلمة المرور يجب أن لا تقل على ${MIN_USERNAME_LENGTH} ${MIN_USERNAME_LENGTH > 10 ? 'حرفا' : 'أحرف'}`,
    )
    .max(
      MAX_USERNAME_LENGTH,
      `كلمة المرور يجب أن لا تزيد عن ${MAX_USERNAME_LENGTH} ${MAX_USERNAME_LENGTH > 10 ? 'حرفا' : 'أحرف'}`,
    ),
  password: yup
    .string()
    .min(
      MIN_PASSWORD_LENGTH,
      `كلمة المرور يجب أن لا تقل على ${MIN_PASSWORD_LENGTH} ${MIN_PASSWORD_LENGTH > 10 ? 'رمزا' : 'رموز'}`,
    )
    .required('كلمة المرور مطلوبة'),
});

export type updateUsernameFormData = yup.InferType<typeof updateUsernameSchema>;

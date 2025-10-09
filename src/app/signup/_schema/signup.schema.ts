import {
  MAX_USERNAME_LENGTH,
  MIN_PASSWORD_LENGHT,
  MIN_USERNAME_LENGTH,
} from '@/constants/lengths';
import * as yup from 'yup';

export const signupSchema = yup.object({
  username: yup
    .string()
    .required('اسم المستخدم مطلوب')
    .min(
      MIN_USERNAME_LENGTH,
      `يجب أن لا يقل الاسم الثاني عن ${MIN_USERNAME_LENGTH} حروف`,
    )
    .max(
      MAX_USERNAME_LENGTH,
      `يجب أن لا يزيد الاسم الثاني عن ${MAX_USERNAME_LENGTH} حرفا`,
    )
    .trim(),
  email: yup
    .string()
    .required('البريد الالكتروني مطلوب')
    .email('بريدك الالكتروني غير صالح')
    .trim(),
  password: yup
    .string()
    .required('كلمة المرور مطلوبة')
    .min(
      MIN_PASSWORD_LENGHT,
      `يجب أن لا تقل كلمة المرور عن ${MIN_PASSWORD_LENGHT} أحرف`,
    )
    .matches(/^[a-zA-Z0-9]+$/, 'يجب أن تحتوي كلمة المرور على حروف وأرقام فقط'),
  confirmPassword: yup
    .string()
    .required('تأكيد كلمة المرور مطلوبة')
    .oneOf([yup.ref('password')], 'كلمتا المرور غير متطابقتين'),
});

export type SignupFormData = yup.InferType<typeof signupSchema>;

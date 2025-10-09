import * as yup from 'yup';

export const updateUsernameSchema = yup.object({
  username: yup
    .string()
    .required('اسم المستخدم مطلوب')
    .min(4, 'كلمة المرور يجب أن لا تقل على 4 أحرف')
    .max(25, 'كلمة المرور يجب أن لا تزيد عن 25 أحرف'),
  password: yup
    .string()
    .min(8, 'كلمة المرور يجب أن لا تقل على 6 أحرف')
    .required('كلمة المرور مطلوبة'),
});

export type updateUsernameFormData = yup.InferType<typeof updateUsernameSchema>;

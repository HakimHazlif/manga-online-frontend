import * as yup from 'yup';

export const signupSchema = yup.object({
  firstName: yup
    .string()
    .required('الاسم الأول مطلوب')
    .min(4, 'يجب أن لا يقل الاسم الأول عن 3 حروف')
    .max(20, 'يجب أن لا يزيد الاسم الأول عن 20 حرفا')
    .trim(),
  lastName: yup
    .string()
    .required('الاسم الثاني مطلوب')
    .min(4, 'يجب أن لا يقل الاسم الثاني عن 3 حروف')
    .max(20, 'يجب أن لا يزيد الاسم الثاني عن 20 حرفا')
    .trim(),
  email: yup
    .string()
    .required('البريد الالكتروني مطلوب')
    .email('بريدك الالكتروني غير صالح')
    .trim(),
  password: yup
    .string()
    .required('كلمة المرور مطلوبة')
    .min(8, 'يجب أن لا تقل كلمة المرور عن 8 أحرف')
    .matches(/^[a-zA-Z0-9]+$/, 'يجب أن تحتوي كلمة المرور على حروف وأرقام فقط'),
  confirmPassword: yup
    .string()
    .required('تأكيد كلمة المرور مطلوبة')
    .oneOf([yup.ref('password')], 'كلمتا المرور غير متطابقتين'),
});

export type SignupFormData = yup.InferType<typeof signupSchema>;

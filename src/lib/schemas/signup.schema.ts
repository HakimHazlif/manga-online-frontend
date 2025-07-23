import { z } from 'zod';

export const signupSchema = z
  .object({
    firstName: z
      .string()
      .min(1, 'مطلوب: رجاء أدخل الاسم الأول')
      .min(4, 'يجب أن لا يقل الاسم الأول عن 3 حروف')
      .max(20, 'يجب أن لا يزيد الاسم الأول عن 20 حرفا')
      .trim(),
    lastName: z
      .string()
      .min(1, 'مطلوب: رجاء أدخل الاسم الأخير')
      .min(4, 'يجب أن لا يقل الاسم الأخير عن 3 حروف')
      .max(20, 'يجب أن لا يزيد الاسم الأخير عن 20 حرفا')
      .trim(),
    email: z
      .email('بريدك الالكتروني غير صالح')
      .min(1, 'مطلوب: رجاء أدخل البريد الالكتروني')
      .trim(),
    password: z
      .string()
      .min(1, 'مطلوب: رجاء أدخل كلمة المرور')
      .min(8, 'يجب أن لا تقل كلمة المرور عن 8 أحرف')
      .regex(/^[a-zA-Z0-9]+$/, {
        message: 'يجب أن تحتوي كلمة المرور على حروف وأرقام فقط',
      }),
    confirmPassword: z.string().min(1, 'مطلوب: رجاء أكد كلمة مرورك'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'كلمتا المرور غير متطابقتين',
  });

export type SignupSchemaType = z.infer<typeof signupSchema>;

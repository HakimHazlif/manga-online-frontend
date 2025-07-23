import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .email('بريدك الالكتروني غير صالح')
    .min(1, 'مطلوب: رجاء أدخل البريد الالكتروني')
    .trim(),
  password: z.string().min(1, 'مطلوب: رجاء أدخل كلمة المرور'),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;

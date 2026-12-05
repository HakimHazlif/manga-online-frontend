import * as yup from 'yup';

export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const optionalText = (min: number, max: number) =>
  yup
    .string()
    .trim()
    .test(
      'length',
      `يجب أن يكون بين ${min} و${max} حرفا`,
      (value) => !value || (value.length >= min && value.length <= max),
    );

export const updateMangaSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required('اسم المانجا مطلوب')
    .min(2, 'الاسم يجب أن لا يقل عن حرفين')
    .max(250, 'الاسم يجب أن لا يزيد عن 250 حرفا'),
  slug: yup
    .string()
    .trim()
    .required('المعرّف (slug) مطلوب')
    .matches(
      SLUG_PATTERN,
      'استخدم أحرفا إنجليزية صغيرة وأرقاما تفصل بينها شرطة (-)',
    ),
  statusId: yup.string().required('اختر حالة المانجا'),
});

export const createMangaSchema = updateMangaSchema.shape({
  author: optionalText(2, 250),
  artist: optionalText(2, 250),
  otherNames: optionalText(2, 250),
  releaseDate: yup
    .string()
    .trim()
    .matches(/^[0-9]*$/, 'سنة الإصدار يجب أن تحتوي على أرقام فقط'),
  summary: optionalText(10, 5000),
  caution: yup.boolean().required(),
});

export type UpdateMangaFormData = yup.InferType<typeof updateMangaSchema>;
export type CreateMangaFormData = yup.InferType<typeof createMangaSchema>;

'use client';

import SolidButton from '@/components/ui/buttons/SolidButton';
import { CancelButton } from '@/components/ui/buttons/CancelButton';
import Backdrop from '@/components/ui/containers/Backdrop';
import Popup from '@/components/ui/containers/Popup';
import InputField from '@/components/ui/inputs/InputField';
import TextArea from '@/components/ui/inputs/TextArea';
import Spinner from '@/components/ui/loading/Spinner';
import { useMangaStatuses } from '@/features/dashboard/hooks/useMangaStatuses';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useId } from 'react';

import { useMangaMutations } from '../hooks/useMangaMutations';
import { CreateMangaBody, Manga } from '../types/manga';
import {
  CreateMangaFormData,
  createMangaSchema,
  updateMangaSchema,
} from '../schema/manga.schema';

type MangaFormDialogProps = {
  manga?: Manga;
  onClose: () => void;
};

const emptyValues: CreateMangaFormData = {
  name: '',
  slug: '',
  statusId: '',
  author: '',
  artist: '',
  otherNames: '',
  releaseDate: '',
  summary: '',
  caution: false,
};

// The backend rejects empty strings for optional fields, so they are omitted.
const toCreateBody = ({
  caution,
  ...fields
}: CreateMangaFormData): CreateMangaBody => {
  const body: CreateMangaBody = {
    name: fields.name,
    slug: fields.slug,
    statusId: fields.statusId,
    caution,
  };
  const optionalKeys = [
    'author',
    'artist',
    'otherNames',
    'releaseDate',
    'summary',
  ] as const;

  optionalKeys.forEach((key) => {
    const value = fields[key]?.trim();
    if (value) body[key] = value;
  });

  return body;
};

const MangaFormDialog = ({ manga, onClose }: MangaFormDialogProps) => {
  const titleId = useId();
  const isEdit = !!manga;
  const { create, update } = useMangaMutations();
  const {
    data: statuses = [],
    isLoading: statusesLoading,
    isAllowed: canReadStatuses,
  } = useMangaStatuses();
  const isSaving = create.isPending || update.isPending;
  const submitLabel = isEdit ? 'حفظ التعديلات' : 'إضافة';

  const initialValues: CreateMangaFormData = manga
    ? {
        ...emptyValues,
        name: manga.name,
        slug: manga.slug,
        statusId: manga.statusId,
      }
    : emptyValues;

  const handleSubmit = (values: CreateMangaFormData) => {
    const onSuccess = () => onClose();

    if (manga) {
      const { name, slug, statusId } = values;
      update.mutate(
        { id: manga.id, body: { name, slug, statusId } },
        { onSuccess },
      );
      return;
    }

    create.mutate(toCreateBody(values), { onSuccess });
  };

  return (
    <Backdrop onClose={onClose}>
      <Popup
        width="w-full max-w-2xl"
        padding="p-4 sm:p-6"
        className="max-h-[90vh] overflow-y-auto"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onClose();
          }}
        >
          <h2 id={titleId} className="mb-4 text-xl font-bold">
            {isEdit ? 'تعديل المانجا' : 'إضافة مانجا جديدة'}
          </h2>

          <Formik
            initialValues={initialValues}
            validationSchema={isEdit ? updateMangaSchema : createMangaSchema}
            onSubmit={handleSubmit}
          >
            <Form className="flex flex-col gap-4 text-sm" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  id="name"
                  label="الاسم"
                  type="text"
                  placeholder="اسم المانجا"
                  maxLength={250}
                  autoFocus
                />
                <InputField
                  id="slug"
                  label="المعرّف في الرابط (slug)"
                  type="text"
                  placeholder="one-piece"
                  dir="ltr"
                />
              </div>

              <div>
                <label
                  htmlFor="statusId"
                  className="block text-sm font-medium text-color-2"
                >
                  الحالة
                </label>
                <Field
                  as="select"
                  id="statusId"
                  name="statusId"
                  disabled={!canReadStatuses || statusesLoading}
                  className="mt-1 block w-full rounded-md border border-color-5 bg-surface-1 px-3 py-2.5 sm:text-base"
                >
                  <option value="">
                    {statusesLoading ? 'جار التحميل...' : 'اختر الحالة'}
                  </option>
                  {statuses.map(({ id, label }) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </Field>
                {!canReadStatuses && !statusesLoading && (
                  <p className="mt-1 text-sm text-color-4">
                    لا تملك صلاحية قراءة حالات المانجا.
                  </p>
                )}
                <ErrorMessage
                  name="statusId"
                  component="p"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              {!isEdit && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField
                      id="author"
                      label="المؤلف (اختياري)"
                      type="text"
                      placeholder="اسم المؤلف"
                      maxLength={250}
                    />
                    <InputField
                      id="artist"
                      label="الرسام (اختياري)"
                      type="text"
                      placeholder="اسم الرسام"
                      maxLength={250}
                    />
                    <InputField
                      id="otherNames"
                      label="أسماء أخرى (اختياري)"
                      type="text"
                      placeholder="أسماء بديلة"
                      maxLength={250}
                    />
                    <InputField
                      id="releaseDate"
                      label="سنة الإصدار (اختياري)"
                      type="text"
                      inputMode="numeric"
                      placeholder="2024"
                      maxLength={20}
                    />
                  </div>

                  <TextArea
                    id="summary"
                    label="الملخص (اختياري)"
                    placeholder="نبذة عن القصة"
                    rows={4}
                    maxLength={5000}
                  />

                  <label className="flex cursor-pointer items-center gap-2 text-color-2">
                    <Field
                      type="checkbox"
                      name="caution"
                      className="size-4 accent-primary-500"
                    />
                    محتوى يتطلب تنبيها
                  </label>
                </>
              )}

              <div className="flex flex-wrap gap-3">
                <SolidButton
                  type="submit"
                  disabled={isSaving}
                  paddings="py-2 px-6"
                  className="justify-center font-semibold sm:text-lg"
                >
                  {isSaving ? (
                    <Spinner size={22} color="text-white" />
                  ) : (
                    submitLabel
                  )}
                </SolidButton>
                <CancelButton onClose={onClose} />
              </div>
            </Form>
          </Formik>
        </div>
      </Popup>
    </Backdrop>
  );
};

export default MangaFormDialog;

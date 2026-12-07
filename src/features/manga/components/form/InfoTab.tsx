'use client';

import InputField from '@/components/ui/inputs/InputField';
import TextArea from '@/components/ui/inputs/TextArea';
import { useComictypes } from '@/features/comictype/hooks/useComictypes';
import { useMangaStatuses } from '@/features/dashboard/hooks/useMangaStatuses';
import { ErrorMessage, Field } from 'formik';

const SELECT_CLASS =
  'mt-1 block w-full rounded-md border border-color-5 bg-surface-1 px-3 py-2.5 sm:text-base';

const InfoTab = () => {
  const {
    data: statuses = [],
    isLoading: statusesLoading,
    isAllowed: canReadStatuses,
  } = useMangaStatuses();
  const {
    data: types = [],
    isLoading: typesLoading,
    isError: typesError,
  } = useComictypes();

  return (
    <div className="flex flex-col gap-4">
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

      <div className="grid gap-4 sm:grid-cols-2">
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
            className={SELECT_CLASS}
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

        <div>
          <label
            htmlFor="typeId"
            className="block text-sm font-medium text-color-2"
          >
            النوع (اختياري)
          </label>
          <Field
            as="select"
            id="typeId"
            name="typeId"
            disabled={typesLoading}
            className={SELECT_CLASS}
          >
            <option value="">
              {typesLoading ? 'جار التحميل...' : 'بدون نوع'}
            </option>
            {types.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </Field>
          {typesError && (
            <p className="mt-1 text-sm text-red-600">
              تعذر تحميل أنواع المانجا
            </p>
          )}
        </div>
      </div>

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
    </div>
  );
};

export default InfoTab;

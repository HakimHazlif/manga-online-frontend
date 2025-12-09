import { MAX_AVATAR_SIZE } from '@/constants/fileSizes';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { useAddComment } from '@/hooks/comment/useAddComment';
import { CommentFormData } from '@/schemas/commentSchema';
import { ErrorMessage, Form, useFormikContext } from 'formik';
import { ChangeEvent, Dispatch, SetStateAction, useState } from 'react';
import CommentInput from '../inputs/CommentInput';
import { MAX_COMMENT_LENGTH } from '@/constants/lengths';
import CommentImagesGalury from '@/components/features/comment/CommentImagesGalury';
import FlexContainer from '../containers/FlexContainer';
import CommentAttachments from '@/components/features/comment/CommentAttachments';
import Spinner from '../loading/Spinner';

const CommentForm = ({
  rows = 4,
  addCancelButton = false,
  images,
  setImages,
}: {
  rows?: number;
  addCancelButton?: boolean;
  images: {
    file: File;
    preview: string | ArrayBuffer | null | undefined;
    id: number;
  }[];
  setImages: Dispatch<
    SetStateAction<
      {
        file: File;
        preview: string | ArrayBuffer | null | undefined;
        id: number;
      }[]
    >
  >;
}) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const { setOpenCommentField } = useCommentContext();
  const { errors, touched, setErrors } = useFormikContext<CommentFormData>();
  const { isLoading } = useAddComment();

  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target?.files || []);
    const maxSizeByMB = MAX_AVATAR_SIZE / (1024 * 1024);

    if (images.length > 10) {
      setErrors({
        ...errors,
        images: 'الحد الأقصى لعدد الصور المرفوعة هو 10 صور',
      });
      return;
    }

    if (files.length + images.length > 10) {
      setErrors({
        ...errors,
        images: 'لا يمكنك رفع أكثر من 10 صور في المرة الواحدة',
      });
      return;
    }

    files.forEach((file) => {
      if (file.size > MAX_AVATAR_SIZE) {
        setErrors({
          ...errors,
          images: `يجب أن يكون حجم الملف أقل من ${maxSizeByMB}MB`,
        });
        return;
      }

      const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
      ];
      if (!allowedTypes.includes(file.type)) {
        setErrors({
          ...errors,
          images: 'نوع الملف غير مدعوم. استخدم JPG, PNG, أو WebP',
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setImages((prevImage) => [
          ...prevImage,
          {
            file,
            preview: e.target?.result,
            id: Date.now() + Math.random(),
          },
        ]);
      };
      reader.readAsDataURL(file);
    });

    // console.log(images);
    e.target.value = '';
  }

  function handleRemoveImage(id: number) {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }

  return (
    <Form
      className={`mt-1 rounded-md shadow-sm py-4 px-6 bg-surface-1 ${
        (errors.content && touched.content) || (errors.images && touched.images)
          ? 'border border-red-500'
          : ''
      } ${isFocused ? 'outline-primary-500' : 'outline-0'}`}
    >
      <CommentInput
        id="content"
        label="تعليق المستخدم"
        placeholder="شارك أفكارك حول هذا الفصل..."
        setIsFocused={setIsFocused}
        rows={rows}
        maxLength={MAX_COMMENT_LENGTH}
      />

      {images.length > 0 && (
        <CommentImagesGalury
          images={images}
          handleRemoveImage={handleRemoveImage}
        />
      )}

      <ErrorMessage
        name="content"
        component="p"
        className="mt-1 text-sm text-red-600"
      />
      {!errors.content && (
        <ErrorMessage
          name="images"
          component="p"
          className="mt-1 text-sm text-red-600"
        />
      )}

      <FlexContainer
        jusifyContent="justify-between"
        className=" mt-2 pt-2 w-full"
        gap="gap-1"
      >
        <CommentAttachments
          handleImageUpload={handleImageUpload}
          images={images}
        />

        <FlexContainer gap="gap-2">
          <button
            className="px-6 py-2 bg-primary-500 hover:bg-primary-400 disabled:cursor-not-allowed text-white rounded-md transition font-medium cursor-pointer"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? <Spinner size={22} color="text-white" /> : 'نشر'}
          </button>

          {addCancelButton && (
            <button
              className="px-6 py-2 bg-color-6/50 hover:bg-color-5/50 disabled:cursor-not-allowed text-color-1 rounded-md transition font-medium cursor-pointer"
              disabled={isLoading}
              onClick={() => setOpenCommentField(null)}
            >
              إلغاء
            </button>
          )}
        </FlexContainer>
      </FlexContainer>
    </Form>
  );
};

export default CommentForm;

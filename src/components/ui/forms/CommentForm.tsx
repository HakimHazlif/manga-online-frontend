import { MAX_AVATAR_SIZE } from '@/constants/fileSizes';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { useAddComment } from '@/hooks/comment/useAddComment';
import { CommentFormData } from '@/schemas/commentSchema';
import { ErrorMessage, Form, useFormikContext } from 'formik';
import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from 'react';
import CommentInput from '../inputs/CommentInput';
import { MAX_COMMENT_LENGTH } from '@/constants/lengths';
import CommentImagesGalury from '@/components/features/comment/CommentImagesGalury';
import FlexContainer from '../containers/FlexContainer';
import CommentAttachments from '@/components/features/comment/CommentAttachments';
import Spinner from '../loading/Spinner';
import { ClientImage } from '@/types/general';
import { IoSendSharp } from 'react-icons/io5';

const CommentForm = ({
  rows = 4,
  addCancelButton = false,
  images,
  setImages,
}: {
  rows?: number;
  addCancelButton?: boolean;
  images: ClientImage[];
  setImages: Dispatch<SetStateAction<ClientImage[]>>;
}) => {
  const { errors, touched, setErrors, values } =
    useFormikContext<CommentFormData>();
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
            imageUrl: e.target?.result,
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

  useEffect(() => {
    values.images = images.map((img) => img.file);
  }, [values, images]);

  return (
    <Form>
      {images.length > 0 && (
        <CommentImagesGalury
          images={images}
          handleRemoveImage={handleRemoveImage}
        />
      )}

      <CommentInput
        id="content"
        label="تعليق المستخدم"
        placeholder="شارك أفكارك حول هذا الفصل..."
        rows={1}
        maxLength={MAX_COMMENT_LENGTH}
        handleImageUpload={handleImageUpload}
        addCancelButton={addCancelButton}
      />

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
    </Form>
  );
};

export default CommentForm;

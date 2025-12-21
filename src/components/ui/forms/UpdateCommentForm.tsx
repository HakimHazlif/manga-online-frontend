import { useAddImageToComment } from '@/hooks/comment/useAddImageToComment';
import { useDeleteImageFromComment } from '@/hooks/comment/useDeleteImageFromComment';
import { CommentFormData } from '@/schemas/commentSchema';
import { Comment } from '@/types/comment';
import { ErrorMessage, Form, useFormikContext } from 'formik';
import { ChangeEvent, useState } from 'react';
import CommentInput from '../inputs/CommentInput';
import { MAX_COMMENT_LENGTH } from '@/constants/lengths';
import CommentImagesGalury from '@/components/features/comment/CommentImagesGalury';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { MAX_AVATAR_SIZE } from '@/constants/fileSizes';
import FlexContainer from '../containers/FlexContainer';
import CommentAttachments from '@/components/features/comment/CommentAttachments';
import Spinner from '../loading/Spinner';

const UpdateCommentForm = ({
  comment,
  rows = 4,
  isCommentLoading,
}: {
  comment: Comment;
  rows?: number;
  isCommentLoading: boolean;
}) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const { currentItemData, setOpenCommentUpdate } = useCommentContext();

  const { errors, touched, setErrors } = useFormikContext<CommentFormData>();

  const { addCommentImage, isLoading: isAddingImages } = useAddImageToComment();
  const { deleteCommentImage, isLoading: isDeletingImages } =
    useDeleteImageFromComment();
  const isLoading = isAddingImages || isDeletingImages || isCommentLoading;

  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target?.files || []);
    const maxSizeByMB = MAX_AVATAR_SIZE / (1024 * 1024);

    if (comment?.images.length > 10) {
      setErrors({
        ...errors,
        images: 'الحد الأقصى لعدد الصور المرفوعة هو 10 صور',
      });
      return;
    }

    if (files.length + comment?.images.length > 10) {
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

      if (currentItemData)
        addCommentImage({
          images: files,
          itemId: currentItemData?.itemId,
          category: currentItemData?.category,
          commentId: comment.id,
        });
    });

    e.target.value = '';
  }

  function handleRemoveImage(id: number) {
    const image = comment?.images.find((img) => img.id === id);

    if (image && currentItemData)
      deleteCommentImage({
        images: [image],
        itemId: currentItemData?.itemId,
        category: currentItemData?.category,
        commentId: comment.id,
      });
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
        placeholder={
          isCommentLoading
            ? 'جاري تحميل تعليقك...'
            : 'شارك أفكارك حول هذا الفصل...'
        }
        setIsFocused={setIsFocused}
        rows={rows}
        maxLength={MAX_COMMENT_LENGTH}
      />

      {comment?.images.length > 0 && (
        <CommentImagesGalury
          images={comment?.images}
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
          isLoading={isLoading}
        />

        <FlexContainer gap="gap-2">
          <button
            className="px-6 py-2 bg-primary-500 hover:bg-primary-400 disabled:cursor-not-allowed text-white rounded-md transition font-medium cursor-pointer"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? <Spinner size={22} color="text-white" /> : 'نشر'}
          </button>

          <button
            className="px-6 py-2 bg-color-6/50 hover:bg-color-5/50 disabled:cursor-not-allowed text-color-1 rounded-md transition font-medium cursor-pointer"
            disabled={isLoading}
            onClick={() => setOpenCommentUpdate(null)}
          >
            إلغاء
          </button>
        </FlexContainer>
      </FlexContainer>
    </Form>
  );
};

export default UpdateCommentForm;

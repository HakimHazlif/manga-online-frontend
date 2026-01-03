'use client';

import { useAddComment } from '@/hooks/comment/useAddComment';
import { CommentFormData } from '@/schemas/commentSchema';
import { Field, useFormikContext } from 'formik';
import { Dispatch, InputHTMLAttributes, SetStateAction, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import CommentAttachments from '@/components/features/comment/CommentAttachments';
import Spinner from '../loading/Spinner';
import { IoSendSharp } from 'react-icons/io5';
import { useCommentContext } from '@/context/CommentsProvider.context';

type FormId = keyof CommentFormData;

const CommentInput = ({
  id,
  label,
  placeholder,
  rows = 4,
  handleImageUpload,
  addCancelButton = false,
  ...props
}: {
  id: FormId;
  label: string;
  placeholder: string;
  rows?: number;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  addCancelButton?: boolean;
} & InputHTMLAttributes<HTMLTextAreaElement>) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const { setOpenCommentField } = useCommentContext();

  const { errors, touched, setErrors, values } =
    useFormikContext<CommentFormData>();
  const { isLoading } = useAddComment();

  return (
    <FlexContainer
      jusifyContent=""
      className={`mt-1 rounded-full shadow-sm p-1 pr-5 bg-surface-1 border ${
        (errors.content && touched.content) || (errors.images && touched.images)
          ? 'border-red-500'
          : ''
      } ${isFocused ? 'outline-primary-500' : 'outline-0'}`}
    >
      <div className="w-full">
        <label htmlFor={id} className="hidden">
          {label}
        </label>
        <Field
          id={id}
          name={id}
          placeholder={placeholder}
          className="block w-full pl-3 py-2 sm:text-base outline-0 text-color-1 placeholder:text-color-3"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={rows}
          {...props}
        />
      </div>

      <FlexContainer jusifyContent="justify-between" gap="gap-1">
        <CommentAttachments handleImageUpload={handleImageUpload} />
      </FlexContainer>
      <FlexContainer gap="gap-2">
        <button
          className="p-2 bg-primary-500 hover:bg-primary-400 disabled:cursor-not-allowed text-white rounded-full transition font-medium cursor-pointer"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <Spinner size={22} color="text-white" />
          ) : (
            <IoSendSharp size={22} color="text-white" />
          )}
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
  );
};

export default CommentInput;

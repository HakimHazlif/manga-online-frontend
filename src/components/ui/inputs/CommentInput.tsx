'use client';

import { useAddComment } from '@/hooks/comment/useAddComment';
import { CommentFormData } from '@/schemas/commentSchema';
import { Field, useFormikContext } from 'formik';
import { InputHTMLAttributes, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import CommentAttachments from '@/components/features/comment/CommentAttachments';
import Spinner from '../loading/Spinner';
import { IoClose, IoSendSharp } from 'react-icons/io5';
import { useCommentContext } from '@/context/CommentsProvider.context';
import ExpandTextarea from './ExpandTextarea';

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
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const { setOpenCommentField } = useCommentContext();

  const { errors, touched } = useFormikContext<CommentFormData>();
  const { isLoading } = useAddComment();

  return (
    <FlexContainer
      jusifyContent=""
      alignItems="items-end"
      className={`mt-1 ${isExpanded ? 'rounded-2xl' : 'rounded-full'} shadow-sm p-1 pr-5 pl-2 bg-surface-1 border ${
        (errors.content && touched.content) || (errors.images && touched.images)
          ? 'border-red-500'
          : ''
      } ${isFocused ? 'outline-primary-500' : 'outline-0'}`}
    >
      <div className="w-full">
        <label htmlFor={id} className="hidden">
          {label}
        </label>
        {/* <Field
          // as="textarea"
          id={id}
          name={id}
          placeholder={placeholder}
          className="block w-full pl-3 py-2 sm:text-base outline-0 text-color-1 placeholder:text-color-3"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        /> */}
        <ExpandTextarea
          id={id}
          name={id}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          setIsExpanded={setIsExpanded}
        />
      </div>

      <CommentAttachments handleImageUpload={handleImageUpload} />
      <FlexContainer gap="gap-1">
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
            className="bg-color-6/20 hover:bg-color-6/50 duration-200 transition-colors disabled:cursor-not-allowed rounded-full cursor-pointer flex items-center justify-center p-2"
            disabled={isLoading}
            onClick={() => setOpenCommentField(null)}
          >
            <IoClose size={22} />
          </button>
        )}
      </FlexContainer>
    </FlexContainer>
  );
};

export default CommentInput;

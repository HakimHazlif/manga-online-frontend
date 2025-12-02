import { CommentFormData } from '@/schemas/commentSchema';
import { Field } from 'formik';
import { Dispatch, InputHTMLAttributes, SetStateAction } from 'react';

type FormId = keyof CommentFormData;

const CommentInput = ({
  id,
  label,
  placeholder,
  rows = 4,
  setIsFocused,
  ...props
}: {
  id: FormId;
  label: string;
  placeholder: string;
  rows?: number;
  setIsFocused: Dispatch<SetStateAction<boolean>>;
} & InputHTMLAttributes<HTMLTextAreaElement>) => {
  return (
    <div>
      <label htmlFor={id} className="hidden">
        {label}
      </label>
      <Field
        as="textarea"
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
  );
};

export default CommentInput;

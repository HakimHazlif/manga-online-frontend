import { CommentFormData } from '@/schemas/commentSchema';
import { ErrorMessage, Field, useFormikContext } from 'formik';
import { ChangeEvent, InputHTMLAttributes, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import { IoIosImages } from 'react-icons/io';
import { MAX_AVATAR_SIZE } from '@/constants/fileSizes';
import { FaSmile } from 'react-icons/fa';
import { IconType } from 'react-icons';

const maxSizeByMB = MAX_AVATAR_SIZE / (1024 * 1024);

type FormId = keyof CommentFormData;

type TextAreaProps = {
  id: FormId;
  label: string;
  placeholder: string;
  rows?: number;
};

type Attachs = {
  id: string;
  icon: IconType;
  title: string;
};

const attaches: Attachs[] = [
  { id: 'image', icon: IoIosImages, title: 'إضافة صورة' },
  { id: 'imoji', icon: FaSmile, title: 'إضافة إيموجي' },
];

const CommentInput = ({
  id,
  label,
  placeholder,
  rows = 4,
  ...props
}: TextAreaProps & InputHTMLAttributes<HTMLTextAreaElement>) => {
  const [isFocused, setIsFocused] = useState(false);
  const [images, setImages] = useState<
    {
      file: File;
      preview: string | ArrayBuffer | null | undefined;
      id: number;
    }[]
  >([]);
  const [imagesError, setImagesError] = useState<string>('');

  const { errors, touched } = useFormikContext<CommentFormData>();

  const error = errors[id];
  const touchedField = touched[id];

  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target?.files || []);

    files.forEach((file) => {
      if (file.size > MAX_AVATAR_SIZE) {
        setImagesError(`يجب أن يكون حجم الملف أقل من ${maxSizeByMB}MB`);
        return;
      }

      const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
      ];
      if (!allowedTypes.includes(file.type)) {
        setImagesError('نوع الملف غير مدعوم. استخدم JPG, PNG, أو WebP');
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

    e.target.value = '';
  }

  function handleRemoveImage(id: number) {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }

  return (
    <div>
      <label htmlFor={id} className="hidden">
        {label}
      </label>
      <div
        className={`mt-1 rounded-md shadow-sm py-4 px-6 bg-surface-1 ${
          error && touchedField ? 'border border-red-500' : ''
        } ${isFocused ? 'outline-primary-500' : 'outline-0'}`}
      >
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

        {images.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3 mb-2">
            {images.map((img) => (
              <div key={img.id} className="relative group">
                <img
                  src={img.preview as string}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded border-2 border-gray-300"
                />
                <button
                  onClick={() => handleRemoveImage(img.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        )}

        <FlexContainer
          jusifyContent="justify-between"
          className=" mt-2 pt-2 w-full"
          gap="gap-1"
        >
          <FlexContainer jusifyContent="" gap="gap-2">
            {attaches.map((attach) => (
              <>
                <button
                  key={attach.id}
                  className={`p-2 rounded-full hover:bg-surface-hover cursor-pointer`}
                  title={attach.title}
                >
                  <attach.icon size={18} className="text-color-3" />
                </button>

                {attach.id === 'image' && (
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                )}
              </>
            ))}
          </FlexContainer>

          <button className="px-6 py-2 bg-primary-500 hover:bg-primary-400 disabled:cursor-not-allowed text-white rounded-md transition font-medium">
            نشر
          </button>
        </FlexContainer>
      </div>
      <ErrorMessage
        name={id}
        component="p"
        className="mt-1 text-sm text-red-600"
      />
      {imagesError && (
        <p className="mt-1 text-sm text-red-600">{imagesError}</p>
      )}
    </div>
  );
};

export default CommentInput;

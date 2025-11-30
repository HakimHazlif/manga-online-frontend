import { CommentFormData } from '@/schemas/commentSchema';
import { ErrorMessage, Field, useFormikContext } from 'formik';
import { ChangeEvent, InputHTMLAttributes, useRef, useState } from 'react';
import FlexContainer from '../containers/FlexContainer';
import { IoIosImages } from 'react-icons/io';
import { MAX_AVATAR_SIZE } from '@/constants/fileSizes';
import { FaSmile } from 'react-icons/fa';
import { IconType } from 'react-icons';
import { IoClose } from 'react-icons/io5';
import Image from 'next/image';

const maxSizeByMB = MAX_AVATAR_SIZE / (1024 * 1024);

type FormId = keyof CommentFormData;

type TextAreaProps = {
  id: FormId;
  label: string;
  placeholder: string;
  rows?: number;
  addCancelButton?: boolean;
};

type Attachs = {
  id: string;
  icon: IconType;
  title: string;
  onClick?: () => void;
};

const CommentInput = ({
  id,
  label,
  placeholder,
  rows = 4,
  addCancelButton = false,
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
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { errors, touched } = useFormikContext<CommentFormData>();

  const error = errors[id];
  const touchedField = touched[id];

  const attaches: Attachs[] = [
    {
      id: 'image',
      icon: IoIosImages,
      title: 'إضافة صورة',
      onClick: () => fileInputRef.current?.click(),
    },
  ];

  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    setImagesError('');
    const files = Array.from(e.target?.files || []);

    if (images.length >= 10) {
      setImagesError('الحد الأقصى لعدد الصور المرفوعة هو 10 صور');
      return;
    }

    if (files.length + images.length > 10) {
      setImagesError('لا يمكنك رفع أكثر من 10 صور في المرة الواحدة');
      return;
    }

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
    setImagesError('');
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
          <div className="flex flex-wrap md:gap-4 gap-2 mt-3 mb-2">
            {images.map((img) => (
              <div
                key={img.id}
                className="relative group w-40 h-40 rounded border-2 border-gray-300"
              >
                <Image
                  src={img.preview as string}
                  alt="Preview"
                  className="object-cover"
                  fill
                />
                <button
                  onClick={() => handleRemoveImage(img.id)}
                  className="absolute -top-2.5 -right-2.5 bg-red-500 text-white rounded-full flex justify-center items-center p-1 opacity-0 group-hover:opacity-100 transition cursor-pointer"
                >
                  <IoClose className="text-lg" />
                </button>
              </div>
            ))}
          </div>
        )}

        <ErrorMessage
          name={id}
          component="p"
          className="mt-1 text-sm text-red-600"
        />
        {imagesError && (
          <p className="mt-1 text-sm text-red-600">{imagesError}</p>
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
                  onClick={attach.onClick}
                  className={`p-2 rounded-full hover:bg-surface-hover cursor-pointer`}
                  title={attach.title}
                >
                  <attach.icon size={18} className="text-color-3" />
                </button>

                {attach.id === 'image' && (
                  <input
                    ref={fileInputRef}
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

          <FlexContainer gap="gap-2">
            <button className="px-6 py-2 bg-primary-500 hover:bg-primary-400 disabled:cursor-not-allowed text-white rounded-md transition font-medium">
              نشر
            </button>

            {addCancelButton && (
              <button className="px-6 py-2 bg-color-6/50 hover:bg-color-5/50 disabled:cursor-not-allowed text-color-1 rounded-md transition font-medium">
                إلغاء
              </button>
            )}
          </FlexContainer>
        </FlexContainer>
      </div>
    </div>
  );
};

export default CommentInput;

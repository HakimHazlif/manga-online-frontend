import FlexContainer from '@/components/ui/containers/FlexContainer';
import { CommentFormData } from '@/schemas/commentSchema';
import { useFormikContext } from 'formik';
import { ChangeEvent, useEffect, useRef } from 'react';
import { IconType } from 'react-icons';
import { IoIosImages } from 'react-icons/io';

type Attachs = {
  id: string;
  icon: IconType;
  title: string;
  onClick?: () => void;
};

const CommentAttachments = ({
  handleImageUpload,
  images,
}: {
  handleImageUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  images: {
    file: File;
    preview: string | ArrayBuffer | null | undefined;
    id: number;
  }[];
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { values } = useFormikContext<CommentFormData>();

  const attaches: Attachs[] = [
    {
      id: 'image',
      icon: IoIosImages,
      title: 'إضافة صورة',
      onClick: () => fileInputRef.current?.click(),
    },
  ];

  useEffect(() => {
    values.images = images.map((img) => img.file);
  }, [values, images]);

  return (
    <FlexContainer jusifyContent="" gap="gap-2">
      {attaches.map((attach) => (
        <>
          <button
            key={attach.id}
            onClick={attach.onClick}
            className={`p-2 rounded-full hover:bg-surface-hover cursor-pointer`}
            title={attach.title}
            type="button"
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
  );
};

export default CommentAttachments;

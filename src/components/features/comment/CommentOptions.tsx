'use client';

import CommentableButton from '@/components/ui/buttons/CommentableButton';
import { useAppSelector } from '@/hooks/globalState.hook';
import { MemeberUser } from '@/types/user';
import { useRef, useState } from 'react';
import { SlOptions } from 'react-icons/sl';
import {
  user as currentUser,
  isLoggedIn,
} from '../../../store/slices/user.slice';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useDeleteComment } from '@/hooks/comment/useDeleteComment';
import { useCommentContext } from '@/context/CommentsProvider.context';
import { useUpdateComment } from '@/hooks/comment/useUpdateComment';
import { CommentStatus } from '@/types/enums';
import toast from 'react-hot-toast';
import DeleteConfirmation from '@/components/ui/DeleteConfirmation';
import { IoFlagOutline } from 'react-icons/io5';
import { BsPencil } from 'react-icons/bs';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { FiTrash2 } from 'react-icons/fi';
import { LuPencilLine } from 'react-icons/lu';

const CommentOptions = ({
  user,
  commentId,
  parentCommentId,
  isHidden = false,
}: {
  user: MemeberUser;
  commentId: number;
  parentCommentId?: number;
  isHidden?: boolean;
}) => {
  const { id } = useAppSelector(currentUser);
  const { currentItemData, setOpenCommentUpdate, setCurrentParentCommentId } =
    useCommentContext();
  const [openDeleteConfirmation, setOpenDeleteConfirmation] =
    useState<boolean>(false);
  const [openOptions, setOpenOptions] = useState<boolean>(false);
  const optionsRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const { deleteComment, isLoading: isDeleting } = useDeleteComment();
  const { updateComment, isLodding: isUpdating } = useUpdateComment();
  const isLoading = isDeleting || isUpdating;

  const handleCloseOptions = () => setOpenOptions(false);

  const commentOptions = [
    {
      forAll: true,
      option: 'الإبلاغ عن التعليق',
      Icon: IoFlagOutline,
      onClick: () => {
        handleCloseOptions();
      },
    },
  ];

  function handleUpdateCommetnStatus() {
    if (!currentItemData) {
      toast.error('حدث خطأ ما. رجاء المحاولة لاحقا');
      return;
    }

    const { itemId, category } = currentItemData;

    updateComment(
      {
        updatedComment: {
          status: isHidden ? CommentStatus.active : CommentStatus.hidden,
        },
        commentId,
        itemId,
        category,
      },
      {
        onSuccess: () => {
          toast.success(
            isHidden
              ? 'تم إعادة إظهار التعليق بنجاح'
              : 'تم إخفاء التعليق بنجاح',
          );
          handleCloseOptions();
        },
      },
    );
  }

  function handleDeleteComment() {
    if (!currentItemData) {
      toast.error('حدث خطأ ما. رجاء المحاولة لاحقا');
      return;
    }

    const { itemId, category } = currentItemData;

    deleteComment(
      {
        commentId,
        itemId,
        category,
      },
      {
        onSuccess: () => {
          toast.success('تم حذف التعليق بنجاح');
          setOpenDeleteConfirmation(false);
          handleCloseOptions();
        },
      },
    );
  }

  const ownCommentOptions = [
    {
      forAll: false,
      option: 'تعديل التعليق',
      Icon: LuPencilLine,
      onClick: () => {
        setOpenCommentUpdate(commentId);
        handleCloseOptions();
      },
    },
    {
      forAll: false,
      option: isHidden ? 'إظهار التعليق' : 'إخفاء التعليق',
      Icon: isHidden ? AiOutlineEye : AiOutlineEyeInvisible,
      onClick: handleUpdateCommetnStatus,
    },
    {
      forAll: false,
      option: 'حذف التعليق',
      Icon: FiTrash2,
      onClick: () => setOpenDeleteConfirmation(true),
    },
  ];

  useClickOutside([buttonRef, optionsRef], handleCloseOptions);

  return (
    <div className="">
      <CommentableButton
        padding="p-2 relative z-[80]"
        onClick={() => {
          setCurrentParentCommentId(parentCommentId);
          setOpenOptions((prev) => !prev);
        }}
        buttonRef={buttonRef}
        disabled={isLoading}
      >
        <SlOptions />
      </CommentableButton>

      <div className="relative z-[90]">
        {openOptions && (
          <div
            className="absolute top-full bg-surface-3 text-nowrap rounded flex flex-col overflow-hidden py-2 w-[10rem] text-color-1"
            ref={optionsRef}
          >
            {user?.id !== id &&
              commentOptions.map((op) => (
                <button
                  key={op.option}
                  className="px-4 py-2 hover:bg-surface-hover duration-200 transition-colors text-start cursor-pointer flex gap-2 items-center"
                  onClick={op.onClick}
                  disabled={isLoading}
                >
                  <op.Icon size={18} />
                  <span>{op.option}</span>
                </button>
              ))}

            {user?.id === id &&
              ownCommentOptions.map((op) => (
                <button
                  key={op.option}
                  className="px-4 py-2 hover:bg-surface-hover duration-200 transition-colors text-start cursor-pointer flex gap-2 items-center"
                  onClick={op.onClick}
                >
                  <op.Icon size={18} />
                  <span>{op.option}</span>
                </button>
              ))}
          </div>
        )}
      </div>

      {openDeleteConfirmation && (
        <DeleteConfirmation
          onClose={() => {
            setOpenDeleteConfirmation(false);
            handleCloseOptions();
          }}
          onDelete={handleDeleteComment}
          isDeleting={isDeleting}
          itemName="هذا التعليق"
        />
      )}
    </div>
  );
};

export default CommentOptions;

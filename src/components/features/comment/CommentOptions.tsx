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

const CommentOptions = ({
  user,
  commentId,
}: {
  user: MemeberUser;
  commentId: number;
}) => {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const { id } = useAppSelector(currentUser);
  const { currentItemData, setOpenCommentUpdate } = useCommentContext();
  const [openOptions, setOpenOptions] = useState<boolean>(false);
  const optionsRef = useRef<HTMLDivElement | null>(null);
  const { deleteComment, isLoading } = useDeleteComment();

  const handleCloseOptions = () => setOpenOptions(false);

  const commentOptions = [
    {
      forAll: true,
      option: 'الإبلاغ عن التعليق',
      onClick: () => {
        handleCloseOptions();
      },
    },
  ];

  const ownCommentOptions = [
    {
      forAll: false,
      option: 'تعديل التعليق',
      onClick: () => {
        setOpenCommentUpdate(commentId);
      },
    },
    {
      forAll: false,
      option: 'مسح التعليق',
      onClick: () => {
        if (id === user.id && isLoggedUser && currentItemData) {
          const { itemId, category } = currentItemData;

          deleteComment(
            {
              commentId,
              itemId,
              category,
            },
            {
              onSuccess: handleCloseOptions,
            },
          );
        }
      },
    },
  ];

  useClickOutside([optionsRef], handleCloseOptions);

  return (
    <div className="relative">
      <CommentableButton
        padding="p-2"
        onClick={() => setOpenOptions((prev) => !prev)}
      >
        <SlOptions />
      </CommentableButton>

      {openOptions && (
        <div
          className="absolute top-full bg-surface-3 z-20 text-nowrap rounded flex flex-col overflow-hidden py-2 w-[8rem] text-color-1"
          ref={optionsRef}
        >
          {user.id !== id &&
            commentOptions.map((op) => (
              <button
                key={op.option}
                className="px-4 py-2 hover:bg-surface-hover duration-200 transition-colors text-start cursor-pointer"
                onClick={op.onClick}
              >
                {op.option}
              </button>
            ))}

          {user.id === id &&
            ownCommentOptions.map((op) => (
              <button
                key={op.option}
                className="px-4 py-2 hover:bg-surface-hover duration-200 transition-colors text-start cursor-pointer"
                onClick={op.onClick}
              >
                {op.option}
              </button>
            ))}
        </div>
      )}
    </div>
  );
};

export default CommentOptions;

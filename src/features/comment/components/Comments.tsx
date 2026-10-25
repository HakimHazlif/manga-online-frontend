'use client';

import UsersComments from './UsersComments';
import { useEffect } from 'react';
import { useCommentContext } from '@/context/CommentsProvider.context';
import CommentFormik from '@/features/comment/components/CommentFormik';
import { CommentableTypes } from '@/features/comment/enums/enums';
import CommentsHeader from './CommentsHeader';

const Comments = ({
  itemId,
  category,
  isPopup = false,
}: {
  itemId: string;
  category: CommentableTypes;
  isPopup?: boolean;
}) => {
  const { setCurrentItemData } = useCommentContext();

  useEffect(() => {
    setCurrentItemData({ itemId, category });
  }, [itemId, category, setCurrentItemData]);

  return (
    <article
      id="comments"
      className={
        isPopup
          ? 'flex flex-col h-full justify-between'
          : `rounded-xl py-6 sm:px-6 xs:px-4 px-2 border border-color-6/50`
      }
    >
      <div>
        <CommentsHeader />

        <UsersComments />
      </div>

      <section className="border-t border-color-6/50 pt-2">
        <CommentFormik />
      </section>
    </article>
  );
};

export default Comments;

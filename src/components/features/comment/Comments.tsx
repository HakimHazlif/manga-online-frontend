'use client';

import UsersComments from './UsersComments';
import { useEffect } from 'react';
import { useCommentContext } from '@/context/CommentsProvider.context';
import CommentFormik from '@/components/ui/forms/CommentFormik';
import { CommentableTypes } from '@/types/enums';
import CommentsHeader from './CommentsHeader';

const Comments = ({
  itemId,
  category,
  isPopup = false,
}: {
  itemId: number;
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
          ? 'flex flex-col h-full'
          : `rounded-xl p-6 border border-color-6/50`
      }
    >
      <CommentsHeader isPopup={isPopup} />

      <UsersComments isPopup={isPopup} />

      <section className={`${isPopup ? '' : 'mt-10'}`}>
        <CommentFormik />
      </section>
    </article>
  );
};

export default Comments;

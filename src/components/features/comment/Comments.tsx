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
          ? 'flex flex-col h-full justify-between'
          : `rounded-xl p-6 border border-color-6/50`
      }
    >
      <section>
        <CommentsHeader isPopup={isPopup} />

        <UsersComments isPopup={isPopup} />
      </section>

      <section className={`mt-10 border-t border-color-6/50 pt-2`}>
        <CommentFormik />
      </section>
    </article>
  );
};

export default Comments;

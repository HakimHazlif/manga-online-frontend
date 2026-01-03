'use client';

import UsersComments from './UsersComments';
import { useEffect } from 'react';
import { useCommentContext } from '@/context/CommentsProvider.context';
import CommentFormik from '@/components/ui/forms/CommentFormik';
import { CommentableTypes } from '@/types/enums';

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
    <article id="comments" className="">
      <UsersComments isPopup={isPopup} />

      <section>
        <CommentFormik />
      </section>
    </article>
  );
};

export default Comments;

'use client';

import Heading from '@/components/ui/headings/Heading';
import UsersComments from './UsersComments';
import { useEffect } from 'react';
import { useCommentContext } from '@/context/CommentsProvider.context';
import CommentFormik from '@/components/ui/forms/CommentFormik';
import { CommentableTypes } from '@/types/enums';

const Comments = ({
  itemId,
  category,
}: {
  itemId: number;
  category: CommentableTypes;
}) => {
  const { setCurrentItemData } = useCommentContext();

  useEffect(() => {
    setCurrentItemData({ itemId, category });
  }, [itemId, category, setCurrentItemData]);

  return (
    <article id="comments" className="padding-x mb-20">
      <Heading.SecondLevel className="flex gap-2">تعليقات</Heading.SecondLevel>

      <section>
        <CommentFormik />
      </section>

      <UsersComments />
    </article>
  );
};

export default Comments;

'use client';

import CommentForm from '@/components/ui/forms/CommentForm';
import Heading from '@/components/ui/headings/Heading';
import UsersComments from './UsersComments';
import { CategoryType } from '@/types/general';
import { useEffect } from 'react';
import { useReader } from '@/context/ReaderProvider.context';

const Comments = ({
  itemId,
  category,
}: {
  itemId: number;
  category: CategoryType;
}) => {
  const { setCurrentItemData } = useReader();

  useEffect(() => {
    setCurrentItemData({ itemId, category });
  }, [itemId, category, setCurrentItemData]);

  return (
    <section id="comments" className="padding-x mb-20">
      <Heading.SecondLevel className="flex gap-2">تعليقات</Heading.SecondLevel>

      <CommentForm />

      <UsersComments />
    </section>
  );
};

export default Comments;

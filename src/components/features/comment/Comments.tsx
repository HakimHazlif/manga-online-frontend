import CommentForm from '@/components/ui/forms/CommentForm';
import Heading from '@/components/ui/headings/Heading';
import UsersComments from './UsersComments';
import { CategoryType } from '@/types/general';

const Comments = ({
  itemId,
  category,
}: {
  itemId: number;
  category: CategoryType;
}) => {
  return (
    <section id="comments" className="padding-x mb-20">
      <Heading.SecondLevel className="flex gap-2">تعليقات</Heading.SecondLevel>

      <CommentForm itemId={itemId} category={category} />

      <UsersComments />
    </section>
  );
};

export default Comments;

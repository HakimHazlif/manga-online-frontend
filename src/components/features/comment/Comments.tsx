import CommentForm from '@/components/ui/forms/CommentForm';
import Heading from '@/components/ui/headings/Heading';
import UsersComments from './UsersComments';

const Comments = () => {
  return (
    <section id="comments" className="padding-x mb-20">
      <Heading.SecondLevel className="flex gap-2">تعليقات</Heading.SecondLevel>

      <CommentForm />

      <UsersComments />
    </section>
  );
};

export default Comments;

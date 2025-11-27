import CommentForm from '@/components/ui/forms/CommentForm';
import Heading from '@/components/ui/headings/Heading';

const Comments = () => {
  return (
    <section id="comments" className="padding-x mb-20">
      <Heading.SecondLevel className="flex gap-2">تعليقات</Heading.SecondLevel>

      <CommentForm />
    </section>
  );
};

export default Comments;

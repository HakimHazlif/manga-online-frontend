'use client';

import { useComments } from '@/hooks/comment/useComments.hook';
import UserComment from './UserComment';
import Spinner from '@/components/ui/loading/Spinner';

const UsersComments = () => {
  const { comments, isLoading } = useComments();

  return (
    <section className="mt-12">
      {isLoading ? (
        <Spinner />
      ) : (
        <div>
          {comments?.map((comment) => (
            <UserComment key={comment.id} comment={comment} />
          ))}
        </div>
      )}
    </section>
  );
};

export default UsersComments;

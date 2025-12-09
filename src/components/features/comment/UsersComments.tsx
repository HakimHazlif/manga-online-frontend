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
        <div className="flex flex-col gap-6">
          {comments?.map((comment, index) => (
            <UserComment
              key={comment.id}
              comment={comment}
              isLast={index === comments.length - 1}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default UsersComments;

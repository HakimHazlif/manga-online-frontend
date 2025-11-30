'use client';

import { useChpaterComments } from '@/hooks/comment/useChapterComments.hook';
import UserComment from './UserComment';

const UsersComments = () => {
  const { chapterComments, isLoading } = useChpaterComments(1);

  return (
    <section className="mt-12">
      <div>
        {chapterComments?.map((comment) => (
          <UserComment key={comment.id} comment={comment} />
        ))}
      </div>
    </section>
  );
};

export default UsersComments;

'use client';

import { useComments } from '@/hooks/comment/useComments.hook';
import UserComment from './UserComment';
import Spinner from '@/components/ui/loading/Spinner';
import { getMorphologyExpression } from '@/lib/helper';

const UsersComments = () => {
  const {
    comments,
    isLoading,
    remainingComments,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useComments();

  function handleShowMoreComments() {
    fetchNextPage();
  }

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

      {hasNextPage && !isFetchingNextPage && (
        <button
          onClick={handleShowMoreComments}
          className="mt-6 text-color-2 hover:text-color-1 hover:underline cursor-pointer"
        >
          {isFetchingNextPage
            ? 'جاري تحميل المزيد...'
            : ` عرض المزيد من التعليقات (${getMorphologyExpression(remainingComments, 'تعليق', 'تعليقين', 'تعليقات')})`}
        </button>
      )}
    </section>
  );
};

export default UsersComments;

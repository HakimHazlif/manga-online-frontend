'use client';

import { useComments } from '@/hooks/comment/useComments.hook';
import UserComment from './UserComment';
import Spinner from '@/components/ui/loading/Spinner';
import { getMorphologyExpression } from '@/lib/helper';
import LoadingUserComment from '@/components/ui/loading/LoadingUserComment';

const UsersComments = () => {
  const {
    comments,
    isLoading,
    remainingCount,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useComments();

  function handleShowMoreComments() {
    fetchNextPage();
  }

  return (
    <section className="mt-12">
      <div className="flex flex-col gap-6">
        {isLoading
          ? Array.from({ length: 3 }, (_, i) => i).map((sk) => (
              <LoadingUserComment key={sk} />
            ))
          : comments?.map((comment, index) => (
              <UserComment
                key={comment.id}
                comment={comment}
                isLast={index === comments.length - 1}
              />
            ))}

        {isFetchingNextPage &&
          Array.from({ length: 3 }, (_, i) => i).map((sk) => (
            <LoadingUserComment key={sk} />
          ))}
      </div>

      {hasNextPage && (
        <button
          onClick={handleShowMoreComments}
          className="mt-6 text-color-2 hover:text-color-1 hover:underline cursor-pointer"
        >
          {isFetchingNextPage
            ? 'جاري تحميل المزيد...'
            : ` عرض المزيد من التعليقات (${getMorphologyExpression(remainingCount, 'تعليق', 'تعليقين', 'تعليقات')})`}
        </button>
      )}
    </section>
  );
};

export default UsersComments;

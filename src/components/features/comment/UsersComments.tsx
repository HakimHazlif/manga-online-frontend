'use client';

import { useComments } from '@/hooks/comment/useComments.hook';
import UserComment from './UserComment';
import { getMorphologyExpression } from '@/lib/helper';
import LoadingUserComment from '@/components/ui/loading/LoadingUserComment';
import Heading from '@/components/ui/headings/Heading';
import FlexContainer from '@/components/ui/containers/FlexContainer';

const UsersComments = () => {
  const {
    comments,
    isLoading,
    remainingCount,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    commentsCount,
  } = useComments();

  function handleShowMoreComments() {
    fetchNextPage();
  }

  return (
    <section className="mt-12">
      <FlexContainer jusifyContent="" className="mb-10" gap="gap-4">
        <Heading.SecondLevel fontSize="text-3xl">تعليقات </Heading.SecondLevel>
        <div>
          <span className="py-0.5 px-4 rounded-full bg-primary-400 text-white text-base">
            {commentsCount}
          </span>
        </div>
      </FlexContainer>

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

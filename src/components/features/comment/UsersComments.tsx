'use client';

import { useComments } from '@/hooks/comment/useComments.hook';
import UserComment from './UserComment';
import { getMorphologyExpression } from '@/lib/helper';
import LoadingUserComment from '@/components/ui/loading/LoadingUserComment';
import Heading from '@/components/ui/headings/Heading';
import FlexContainer from '@/components/ui/containers/FlexContainer';

const UsersComments = ({ isPopup = false }: { isPopup?: boolean }) => {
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
    <section
      className={isPopup ? '' : `rounded-xl p-6 border border-color-6/50`}
    >
      <FlexContainer
        jusifyContent=""
        className={`${isPopup ? 'mb-5' : 'mb-10'} text-color-1`}
        gap="gap-4"
      >
        <Heading.ThirdLevel>تعليقات</Heading.ThirdLevel>
        <div>
          <span className="py-0.5 px-4 rounded-full bg-primary-400 text-white text-base">
            {commentsCount}
          </span>
        </div>
      </FlexContainer>

      <div
        className={`${isPopup ? 'overflow-y-scroll max-h-[65vh] scrollbar-custom-1 p-4 rounded-xl border border-color-6/50' : ''} bg-background`}
      >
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
      </div>
    </section>
  );
};

export default UsersComments;

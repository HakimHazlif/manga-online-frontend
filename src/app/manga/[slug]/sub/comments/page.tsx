'use client';

import Comments from '@/components/features/comment/Comments';
import CommentsContextProvider from '@/context/CommentsProvider.context';
import { CommentableTypes } from '@/types/enums';
import { useSearchParams } from 'next/navigation';

const MangaCommentsPage = () => {
  const searchParams = useSearchParams();
  const mangaId = Number(searchParams.get('mangaId'));

  // if (!mangaId) return <Empty />

  return (
    <article>
      <CommentsContextProvider>
        <Comments itemId={mangaId} category={CommentableTypes.manga} />
      </CommentsContextProvider>
    </article>
  );
};

export default MangaCommentsPage;

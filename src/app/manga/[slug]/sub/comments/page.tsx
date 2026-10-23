import Comments from '@/components/features/comment/Comments';
import CommentsContextProvider from '@/context/CommentsProvider.context';
import { MangaApiService } from '@/services/manga/manga.api.service';
import { CommentableTypes } from '@/types/enums';
import { Manga } from '@/types/manga';

const MangaCommentsPage = async ({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) => {
  const { slug } = await params;
  const manga: Manga = await MangaApiService.getBySlug(slug);

  return (
    <article>
      <CommentsContextProvider>
        <Comments itemId={manga.id} category={CommentableTypes.manga} />
      </CommentsContextProvider>
    </article>
  );
};

export default MangaCommentsPage;

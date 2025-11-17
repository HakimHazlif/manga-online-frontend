import FlexContainer from '@/components/ui/containers/FlexContainer';
import MangaBookmarkButton from './MangaBookmarkButton';
import MangaFavoriteButton from './MangaFavoriteButton';
import ReadChapterButton from './ReadChapterButton';

const MangaButtons = ({
  chapterId,
  mangaSlug,
}: {
  chapterId: number;
  mangaSlug: string;
}) => {
  return (
    <FlexContainer jusifyContent="">
      <ReadChapterButton slug={mangaSlug} chapterId={chapterId} />

      <MangaBookmarkButton />

      <MangaFavoriteButton />
    </FlexContainer>
  );
};

export default MangaButtons;

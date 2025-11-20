import FlexContainer from '@/components/ui/containers/FlexContainer';
import MangaBookmarkButton from './MangaBookmarkButton';
import MangaFavoriteButton from './MangaFavoriteButton';
import ReadChapterButton from './ReadChapterButton';

const MangaButtons = ({
  chapterSlug,
  mangaSlug,
}: {
  chapterSlug: string;
  mangaSlug: string;
}) => {
  return (
    <FlexContainer jusifyContent="">
      <ReadChapterButton slug={mangaSlug} chapterSlug={chapterSlug} />

      <MangaBookmarkButton />

      <MangaFavoriteButton />
    </FlexContainer>
  );
};

export default MangaButtons;

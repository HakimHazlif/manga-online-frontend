import FlexContainer from '@/components/ui/containers/FlexContainer';
import MangaBookmarkButton from './MangaBookmarkButton';
import MangaFavoriteButton from './MangaFavoriteButton';
import ReadChapterButton from './ReadChapterButton';

const MangaButtons = ({
  firstChapterLink,
  mangaId,
}: {
  firstChapterLink: string;
  mangaId: number;
}) => {
  return (
    <FlexContainer jusifyContent="">
      <ReadChapterButton firstChapterLink={firstChapterLink} />

      <MangaBookmarkButton mangaId={mangaId} />

      <MangaFavoriteButton mangaId={mangaId} />
    </FlexContainer>
  );
};

export default MangaButtons;

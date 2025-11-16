import FlexContainer from '@/components/ui/containers/FlexContainer';
import Heading from '@/components/ui/headings/Heading';
import Text from '@/components/ui/text/Text';
import { Manga } from '@/types/manga';

const MangaPageHeader = ({ manga }: { manga: Manga }) => {
  const { name, otherNames, author, artist } = manga;

  return (
    <div className="pb-2 h-full flex flex-col justify-between">
      <div>
        <Heading.FirstLevel>{name}</Heading.FirstLevel>
        <Text color="text-color-3 dark:text-shadow-lg">{otherNames}</Text>
      </div>

      <FlexContainer flexWrap="flex-wrap" gap="gap-2" jusifyContent="">
        {author && (
          <Heading.SecondLevel fontSize="text-base" color="text-color-2">
            المؤلف: {author}
          </Heading.SecondLevel>
        )}
        {author && artist && author !== artist && <span>&mdash;</span>}
        {author !== artist && artist && (
          <Heading.SecondLevel fontSize="text-base" color="text-color-2">
            الرسام: {artist}
          </Heading.SecondLevel>
        )}
      </FlexContainer>
    </div>
  );
};

export default MangaPageHeader;

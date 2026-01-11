import MangaButtons from '@/components/features/manga/MangaButtons';
import MangaCategories from '@/components/features/manga/MangaCategories';
import MangaContentSection from '@/components/features/manga/MangaContentSection';
import MangaPageHeader from '@/components/features/manga/MangaPageHeader';
import MangaPoster from '@/components/features/manga/MangaPoster';
import MangaStats from '@/components/features/manga/MangaStats';
import UserRating from '@/components/features/user/UserRating';
import HeaderCover from '@/components/layout/hero/HeaderCover';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import ExpandableText from '@/components/ui/text/ExpandableText';
import { getTheFirstChapterOfManga } from '@/services/chapter.action';
import { getManga } from '@/services/manga.action';
import { Chapter } from '@/types/chapter';
import { Manga } from '@/types/manga';
import { MetadataType } from '@/types/Metadata';
import { ReactNode } from 'react';

const MangaLayout = async ({
  params,
  children,
}: {
  params: Promise<{
    slug: string;
  }>;
  children: ReactNode;
}) => {
  const { slug } = await params;
  const manga: Manga = await getManga(slug);
  const firstChapter: { data: Chapter[]; pagination: MetadataType } =
    await getTheFirstChapterOfManga(manga.id);

  const {
    id,
    name,
    status,
    views,
    summary,
    categories,
    rating,
    bookmarksCount,
    favoritesCount,
  } = manga;

  return (
    <Page>
      {/* <div className="overflow-hidden absolute inset-0 max-h-[300px]"> */}
      <div className="blur-md absolute inset-0 max-h-[600px] -z-[1000]">
        <HeaderCover backdrop={slug} alt={`${name} cover`} height="h-[600px]" />
      </div>
      {/* </div> */}

      <div className="grid grid-cols-[236px_1fr] gap-5">
        <FlexContainer direction="flex-col" gap="gap-3">
          <MangaPoster slug={slug} name={name} status={status} />

          <UserRating mangaId={id} />
        </FlexContainer>

        <div className="grid grid-rows-2">
          <MangaPageHeader manga={manga} />

          <div className="py-4 relative flex-1">
            <div className="absolute w-[500vw] top-0 positive-left h-screen bg-background -z-10 overflow-hidden"></div>

            <MangaCategories categories={categories} />

            <MangaStats
              mangaId={id}
              rating={rating}
              views={views || 0}
              bookmarks={bookmarksCount}
              likes={favoritesCount}
            />

            <MangaButtons
              firstChapterLink={`/manga/${slug}/${firstChapter?.data?.[0]?.slug}/1`}
              mangaId={id}
            />
          </div>

          {summary && (
            <div className="mt-2">
              <ExpandableText content={summary} />
            </div>
          )}
        </div>
      </div>

      <MangaContentSection>{children}</MangaContentSection>
    </Page>
  );
};

export default MangaLayout;

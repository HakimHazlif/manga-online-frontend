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
import { ChapterApiService } from '@/services/chapters/chapter.api.service';
import { MangaApiService } from '@/services/manga/manga.api.service';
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
  const manga: Manga = await MangaApiService.getBySlug(slug);
  const firstChapter: { data: Chapter[]; pagination: MetadataType } =
    await ChapterApiService.getFirst(manga.id);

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
    <Page id="chapter-info">
      <div className="blur-md absolute inset-0 max-h-[600px] -z-[1000]">
        <HeaderCover backdrop={slug} alt={`${name} cover`} height="h-[600px]" />
      </div>

      <div className="flex items-start gap-5">
        <FlexContainer
          className="md:max-w-[14.75rem] sm:max-w-[11.75rem]"
          direction="flex-col"
          gap="gap-3"
        >
          <MangaPoster slug={slug} name={name} status={status} />

          <div className="max-xs:hidden">
            <UserRating mangaId={id} />
          </div>
        </FlexContainer>

        <div className="flex-1 flex flex-col">
          <MangaPageHeader manga={manga} />

          <div className="py-4 relative flex-1">
            <div className="absolute w-[500vw] top-0 positive-left h-screen bg-background -z-10 overflow-hidden"></div>

            <div className="max-xs:hidden mb-6">
              <MangaCategories categories={categories} />

              <MangaStats
                mangaId={id}
                rating={rating}
                views={views || 0}
                bookmarks={bookmarksCount}
                likes={favoritesCount}
              />
            </div>

            <div className="max-sm:hidden">
              <MangaButtons
                firstChapterLink={`/manga/${slug}/${firstChapter?.data?.[0]?.slug}/1`}
                mangaId={id}
              />
            </div>
          </div>

          <div className="mt-2 max-md:hidden">
            {summary && <ExpandableText content={summary} />}
          </div>
        </div>
      </div>

      <div className="xs:hidden mt-4 space-y-4">
        <UserRating mangaId={id} />

        <MangaCategories categories={categories} />

        <MangaStats
          mangaId={id}
          rating={rating}
          views={views || 0}
          bookmarks={bookmarksCount}
          likes={favoritesCount}
        />
      </div>

      <div className="sm:hidden my-4">
        <MangaButtons
          firstChapterLink={`/manga/${slug}/${firstChapter?.data?.[0]?.slug}/1`}
          mangaId={id}
        />
      </div>

      <div className="mt-3 md:hidden">
        {summary && <ExpandableText content={summary} />}
      </div>

      <MangaContentSection>{children}</MangaContentSection>
    </Page>
  );
};

export default MangaLayout;

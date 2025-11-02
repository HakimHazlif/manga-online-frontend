import MangaButtons from '@/components/features/manga/MangaButtons';
import MangaCategories from '@/components/features/manga/MangaCategories';
import MangaContentSection from '@/components/features/manga/MangaContentSection';
import MangaPageHeader from '@/components/features/manga/MangaPageHeader';
import MangaPoster from '@/components/features/manga/MangaPoster';
import MangaStats from '@/components/features/manga/MangaStats';
import HeaderCover from '@/components/layout/hero/HeaderCover';
import Page from '@/components/ui/containers/Page';
import ExpandableText from '@/components/ui/text/ExpandableText';
import { getManga } from '@/services/manga.action';
import { Manga } from '@/types/manga';
import { ReactNode } from 'react';

const MangaLayout = async ({
  params,
  children,
}: {
  params: Promise<{
    slug: string;
    id: number;
  }>;
  children: ReactNode;
}) => {
  const slugParam = (await params).slug;
  const manga: Manga = await getManga(slugParam);
  const { slug, name, status, releaseDate, views, summary, categories } = manga;

  return (
    <Page>
      {/* <div className="overflow-hidden absolute inset-0 max-h-[300px]"> */}
      <div className="blur-md absolute inset-0 max-h-[600px] -z-[1000]">
        <HeaderCover backdrop={slug} alt={`${name} cover`} height="h-[600px]" />
      </div>
      {/* </div> */}

      <div className="grid grid-cols-[236px_1fr] gap-5">
        <MangaPoster slug={slug} name={name} status={status} />

        <div className="grid grid-rows-2">
          <MangaPageHeader manga={manga} />

          <div className="py-4 relative flex-1">
            <div className="absolute w-[500vw] top-0 positive-left h-screen bg-background -z-10 overflow-hidden"></div>

            <MangaCategories categories={categories} />

            <MangaStats
              rating={{
                score: 9.2,
                count: 54625,
              }}
              views={views || 0}
              bookmarks={21564}
              likes={56467}
            />

            <MangaButtons />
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

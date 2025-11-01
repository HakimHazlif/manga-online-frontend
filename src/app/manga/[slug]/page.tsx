import OutlineButton from '@/components/ui/buttons/OutlineButton';
import SolidButton from '@/components/ui/buttons/SolidButton';
import HeaderCover from '@/components/layout/hero/HeaderCover';
import MangaContentSection from '@/components/features/manga/MangaContentSection';
import { getManga, getPopularManga } from '@/services/manga.action';
import { Manga } from '@/types/manga';
import { getPictureUrlFormat } from '@/lib/helper';
import Image from 'next/image';
import { BsBookmarkCheckFill } from 'react-icons/bs';
import { CiBookmarkPlus, CiHeart, CiPlay1 } from 'react-icons/ci';
import { FaHeart, FaRegEye, FaStar } from 'react-icons/fa';
import { HiCalendarDateRange } from 'react-icons/hi2';
import Text from '@/components/ui/text/Text';
import FlexContainer from '@/components/ui/containers/FlexContainer';
import Page from '@/components/ui/containers/Page';
import Heading from '@/components/ui/headings/Heading';
import ExpandableText from '@/components/ui/text/ExpandableText';
import MangaCategories from '@/components/features/manga/MangaCategories';
import MangaStats from '@/components/features/manga/MangaStats';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const manga = await getPopularManga();

  return manga.map((m) => ({ slug: m.slug }));
}

const MangaPage = async ({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) => {
  const slugParam = (await params).slug;
  const manga: Manga = await getManga(slugParam);
  const {
    slug,
    name,
    author,
    artist,
    status,
    releaseDate,
    views,
    otherNames,
    summary,
    categories,
  } = manga;

  let statusColor: string;

  switch (status.label) {
    case 'مستمرة':
      statusColor = 'bg-[#4287f5]';
      break;
    case 'مكتملة':
      statusColor = 'bg-[#f58742]';
      break;
    case 'متوقفة':
      statusColor = 'bg-[#f542cb]';
      break;
    default:
      statusColor = 'bg-[#2ea81e]';
      break;
  }

  return (
    <Page>
      {/* <div className="overflow-hidden absolute inset-0 max-h-[300px]"> */}
      <HeaderCover backdrop={slug} alt={`${name} cover`} height="h-[600px]" />
      {/* </div> */}

      <div className="grid grid-cols-[236px_1fr] gap-5">
        <div className="relative w-[236px] h-[320px] rounded-md overflow-hidden">
          <Image
            src={getPictureUrlFormat(slug, 'manga')}
            alt={`${name} cover`}
            fill
            className="object-cover rounded-md"
          />
          <div className="absolute top-2 right-2">
            <span
              className={`${statusColor} px-1.5 py-0.5 text-white rounded-md text-xs`}
            >
              {status.label}
            </span>
          </div>
        </div>

        <FlexContainer
          role="section"
          className=""
          direction="flex-col"
          alignItems="items-start"
          jusifyContent=""
          gap=""
        >
          <div>
            <Heading.FirstLevel>{name}</Heading.FirstLevel>
            <Text color="text-color-3" className="mb-4">
              {otherNames}
            </Text>
            <FlexContainer flexWrap="flex-wrap" gap="gap-2" jusifyContent="">
              {author && (
                <Heading.SecondLevel fontSize="text-base" color="text-color-2">
                  المؤلف: {author}
                </Heading.SecondLevel>
              )}
              {author && artist && <span>&mdash;</span>}
              {author !== artist && artist && (
                <Heading.SecondLevel fontSize="text-base" color="text-color-2">
                  الرسام: {artist}
                </Heading.SecondLevel>
              )}
            </FlexContainer>
          </div>

          <div className="py-5 relative">
            <div className="absolute w-[500vw] top-0 -left-2 sm:-left-4 md:-left-6 lg:-left-10 xl:-left-20 h-screen bg-background -z-10 overflow-hidden"></div>

            <MangaStats
              rating={{
                score: 9.2,
                count: 54625,
              }}
              views={views || 0}
              bookmarks={21564}
              likes={56467}
            />

            <MangaCategories categories={categories} />

            {summary && (
              <div className="mb-6">
                <ExpandableText content={summary} />
              </div>
            )}

            <FlexContainer jusifyContent="">
              <SolidButton paddings="px-5 py-2" className="text-lg md:text-xl">
                <CiPlay1 className="w-7 h-7 md:w-8 md:h-8" />
                <span>ابدأ القراءة</span>
              </SolidButton>

              <OutlineButton
                paddings="px-5 py-2"
                className="text-lg md:text-xl"
              >
                <CiBookmarkPlus className="w-7 h-7 md:w-8 md:h-8" />
                <span>أضف لمكتبتي</span>
              </OutlineButton>

              <OutlineButton
                paddings="px-5 py-1.5"
                className="text-lg md:text-xl "
              >
                <CiHeart className="w-8 h-8 md:w-9 md:h-9" />
                <span>أعجبني</span>
              </OutlineButton>
            </FlexContainer>
          </div>
        </FlexContainer>
      </div>

      <MangaContentSection manga={manga} />
    </Page>
  );
};

export default MangaPage;

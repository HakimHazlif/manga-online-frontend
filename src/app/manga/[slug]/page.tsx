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
      <HeaderCover backdrop={slug} alt={`${name} cover`} height="h-[600px]" />

      <FlexContainer
        role="section"
        className="mt-16"
        alignItems="items-start"
        jusifyContent=""
        gap="gap-5"
      >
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

        <div className="flex-1 text-text-color-1">
          <Heading.FirstLevel>{name}</Heading.FirstLevel>

          <Text color="text-color-3" className="mb-4">
            {otherNames}
          </Text>

          <MangaCategories categories={categories} />

          <FlexContainer
            className="mb-4"
            flexWrap="flex-wrap"
            gap="gap-2"
            jusifyContent=""
          >
            {author && (
              <Heading.SecondLevel fontSize="text-xl" color="text-color-2">
                المؤلف: {author}
              </Heading.SecondLevel>
            )}
            {author && artist && <span>&mdash;</span>}
            {author !== artist && artist && (
              <Heading.SecondLevel fontSize="text-xl" color="text-color-2">
                الرسام: {artist}
              </Heading.SecondLevel>
            )}
          </FlexContainer>

          <div className="flex items-center gap-6 mb-6 text-sm">
            <FlexContainer jusifyContent="" className="text-shadow-lg">
              <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="font-semibold text-shadow-xl ">9.2</span>
              <span className="text-shadow-xl">(12.5k)</span>
            </FlexContainer>
            <FlexContainer jusifyContent="" className="text-shadow-lg">
              <FaHeart className="w-4 h-4 text-red-600 fill-current" />
              <span>{(views / 1000).toFixed(1)}k</span>
            </FlexContainer>
            <FlexContainer jusifyContent="" className="text-shadow-lg">
              <BsBookmarkCheckFill className="w-4 h-4 text-amber-600" />
              <span>{(views / 1000).toFixed(1)}k</span>
            </FlexContainer>
            <FlexContainer jusifyContent="" className="text-shadow-lg">
              <FaRegEye className="w-4 h-4 text-cyan-700 fill-current" />
              <span>{(views / 1000).toFixed(1)}k</span>
            </FlexContainer>
            <FlexContainer jusifyContent="" className="text-shadow-lg">
              <HiCalendarDateRange className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              <span>{releaseDate}</span>
            </FlexContainer>
          </div>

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

            <OutlineButton paddings="px-5 py-2" className="text-lg md:text-xl">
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

      <MangaContentSection manga={manga} />
    </Page>
  );
};

export default MangaPage;

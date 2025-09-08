import { getPictureUrlFormat } from '@/utils/getPictureUrlFormat';
import Link from 'next/link';
import ImageContainer from './ui/ImageContainer';
import EmptyCover from './ui/EmptyCover';
import Image from 'next/image';

const SearchItem = ({
  id,
  title,
  slug,
}: {
  id: number;
  title: string;
  slug: string;
}) => {
  console.log('render');
  return (
    <li>
      <Link
        href={`manga/${id}`}
        className="flex justify-between px-6 max-sm:px-3 items-center w-full cursor-pointer hover:bg-primary-50 py-3 text-black dark:text-white dark:hover:bg-primary-100 dark:hover:text-black"
      >
        <div className="flex gap-5 items-center w-[85%]">
          {slug ? (
            <Image
              src={getPictureUrlFormat(slug, 'manga')}
              alt={`${slug} cover`}
              width={60}
              height={26}
              className="rounded-md"
            />
          ) : (
            <EmptyCover size={15} style="h-[50px] rounded-md" />
          )}

          <h4 className="font-semibold whitespace-nowrap text-ellipsis overflow-hidden max-sm:text-sm">
            {title}
          </h4>
        </div>
      </Link>
    </li>
  );
};

export default SearchItem;
